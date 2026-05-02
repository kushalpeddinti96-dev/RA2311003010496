export const Log = (stack, level, pkg, message) => {
    console.log({
        timestamp: new Date().toISOString(),
        level,
        stack,
        package: pkg,
        message,
    });
};