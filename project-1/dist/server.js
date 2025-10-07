import app from "./app.js";
const PORT = 5000;
let server;
async function bootstrap() {
    server = app.listen(PORT, () => {
        console.log(`Example app listening on port ${PORT}`);
    });
}
bootstrap();
//# sourceMappingURL=server.js.map