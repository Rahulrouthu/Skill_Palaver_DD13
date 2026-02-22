const sequelize = require('./database');
const Run = require('./models/Run');
const Suite = require('./models/Suite');
const Case = require('./models/Case');

const seed = async () => {
    await sequelize.sync({ force: true });

    // Run 1: All pass
    const run1 = await Run.create({
        status: 'PASS',
        total_tests: 5,
        passed_tests: 5,
        failed_tests: 0,
        skipped_tests: 0,
        duration: 1200,
        timestamp: new Date(Date.now() - 86400000) // Yesterday
    });

    const suite1 = await Suite.create({ RunId: run1.id, name: 'Auth Suite', status: 'PASS', duration: 500 });
    await Case.create({ SuiteId: suite1.id, name: 'Login success', status: 'PASS', duration: 100 });
    await Case.create({ SuiteId: suite1.id, name: 'Login failure', status: 'PASS', duration: 100 });

    const suite2 = await Suite.create({ RunId: run1.id, name: 'Checkout Suite', status: 'PASS', duration: 700 });
    await Case.create({ SuiteId: suite2.id, name: 'Add to cart', status: 'PASS', duration: 200 });
    await Case.create({ SuiteId: suite2.id, name: 'Checkout flow', status: 'PASS', duration: 300 });
    await Case.create({ SuiteId: suite2.id, name: 'Payment processing', status: 'PASS', duration: 200 });


    // Run 2: Regression failure
    const run2 = await Run.create({
        status: 'FAIL',
        total_tests: 5,
        passed_tests: 4,
        failed_tests: 1,
        skipped_tests: 0,
        duration: 1100,
        timestamp: new Date()
    });

    const suite3 = await Suite.create({ RunId: run2.id, name: 'Auth Suite', status: 'PASS', duration: 500 });
    await Case.create({ SuiteId: suite3.id, name: 'Login success', status: 'PASS', duration: 100 });
    await Case.create({ SuiteId: suite3.id, name: 'Login failure', status: 'PASS', duration: 100 });

    const suite4 = await Suite.create({ RunId: run2.id, name: 'Checkout Suite', status: 'FAIL', duration: 600 });
    await Case.create({ SuiteId: suite4.id, name: 'Add to cart', status: 'PASS', duration: 200 });
    await Case.create({ SuiteId: suite4.id, name: 'Checkout flow', status: 'FAIL', duration: 200, error_message: 'AssertionError: Order total mismatch' });
    await Case.create({ SuiteId: suite4.id, name: 'Payment processing', status: 'PASS', duration: 200 });


    console.log('Seeded database with 2 runs');
};

seed().then(() => process.exit());
