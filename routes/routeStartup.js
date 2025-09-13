import auth from "./auth.js"
const routeStartup = (app) => {
    // app.use('/', (req, res) => {
    //     res.send("server running")
    // });

    app.use('/api/auth', auth);

    

};

export default routeStartup;
