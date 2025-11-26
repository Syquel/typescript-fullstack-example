import fastify from 'fastify';

const buildApp =
    async () => {
        const app = fastify();

        app.get(
            '/',
            (request) => {
                void request;

                return {
                    message: 'Hello World!'
                };
            }
        );

        return app;
    };

export const app = buildApp();
if (import.meta.env.PROD) {
    const appMsg = await (await app).listen();
    console.info(`Server is listening on: ${appMsg}`);
}
