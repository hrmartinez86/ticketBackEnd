export const errorHandler = (err: { stack: any; status: any; message: any; }, req: any, res: { status: (arg0: any) => { (): any; new(): any; json: { (arg0: { message: any; error: any; }): void; new(): any; }; }; }, next: any) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        message: err.message || 'Internal Server Error',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
};