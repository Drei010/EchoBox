module.exports = async (srv) => {

    const { Feedback } = srv.entities;

    srv.before('CREATE', Feedback, (req) => {
        if (!req.data.name || !req.data.subject || !req.data.message) {
            req.error(400, 'Name, Subject, and Message are required.');
        }
        req.data.createdAt = new Date().toISOString();
    });

    srv.after('READ', Feedback, (each) => {
        if (each.hidden) {
            each.message = '[Hidden Feedback]';
        }
    });

};
