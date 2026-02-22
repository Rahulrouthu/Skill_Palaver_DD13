const express = require('express');
const router = express.Router();
const Run = require('../models/Run');
const Suite = require('../models/Suite');
const Case = require('../models/Case');

// Ingest test run
router.post('/runs', async (req, res) => {
    try {
        const { timestamp, duration, suites, metadata } = req.body;

        // Calculate totals
        let total = 0;
        let passed = 0;
        let failed = 0;
        let skipped = 0;

        // basic structure: suites -> cases
        suites.forEach(suite => {
            suite.cases.forEach(testCase => {
                total++;
                if (testCase.status === 'PASS') passed++;
                else if (testCase.status === 'FAIL') failed++;
                else skipped++;
            });
        });

        const status = failed > 0 ? 'FAIL' : 'PASS';

        const run = await Run.create({
            timestamp: timestamp || new Date(),
            status,
            total_tests: total,
            passed_tests: passed,
            failed_tests: failed,
            skipped_tests: skipped,
            duration,
            metadata
        });

        for (const suiteData of suites) {
            const suite = await Suite.create({
                testRunId: run.id, // Correct foreign key? Sequelize defaults to ModelId usually. Let's check.
                // Actually, belongsTo adds RunId to Suite. 
                RunId: run.id,
                name: suiteData.name,
                duration: suiteData.duration,
                status: suiteData.status
            });

            for (const caseData of suiteData.cases) {
                await Case.create({
                    SuiteId: suite.id,
                    name: caseData.name,
                    status: caseData.status,
                    duration: caseData.duration,
                    error_message: caseData.error_message,
                    stack_trace: caseData.stack_trace
                });
            }
        }

        res.status(201).json(run);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to ingest run' });
    }
});

// List runs (summary)
router.get('/runs', async (req, res) => {
    try {
        const runs = await Run.findAll({
            order: [['timestamp', 'DESC']],
            limit: 50
        });
        res.json(runs);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch runs' });
    }
});

// Get run details
router.get('/runs/:id', async (req, res) => {
    try {
        const run = await Run.findByPk(req.params.id, {
            include: {
                model: Suite,
                include: {
                    model: Case
                }
            }
        });
        if (!run) return res.status(404).json({ error: 'Run not found' });
        res.json(run);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch run details' });
    }
});

// Compare two runs
router.get('/diff/:baseId/:compareId', async (req, res) => {
    try {
        const baseRun = await Run.findByPk(req.params.baseId, {
            include: { model: Suite, include: { model: Case } }
        });
        const compareRun = await Run.findByPk(req.params.compareId, {
            include: { model: Suite, include: { model: Case } }
        });

        if (!baseRun || !compareRun) {
            return res.status(404).json({ error: 'One or both runs not found' });
        }

        // Logic to compare
        // Build map of tests for base
        const baseTests = {};
        baseRun.Suites.forEach(suite => {
            suite.Cases.forEach(c => {
                const key = `${suite.name}::${c.name}`;
                baseTests[key] = c;
            })
        });

        const diff = [];

        compareRun.Suites.forEach(suite => {
            suite.Cases.forEach(c => {
                const key = `${suite.name}::${c.name}`;
                const baseCase = baseTests[key];

                if (!baseCase) {
                    diff.push({ type: 'NEW', key, status: c.status });
                } else if (baseCase.status !== c.status) {
                    diff.push({
                        type: 'CHANGED',
                        key,
                        from: baseCase.status,
                        to: c.status,
                        // details to help debugging
                        baseError: baseCase.error_message,
                        compareError: c.error_message
                    });
                }
            });
        });

        // Check for deleted tests
        // (Optional for now, but good to have)

        res.json({
            baseRunId: baseRun.id,
            compareRunId: compareRun.id,
            diff
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Comparison failed" });
    }
});

module.exports = router;
