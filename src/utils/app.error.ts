// An error whose message is safe to show to the client.
export class AppError extends Error {
    constructor(message: string, public readonly status: number) {
        super(message);
    }
}
