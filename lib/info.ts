const nodeEnv = process.env.NODE_ENV;

const publicHostname = (function getPublicHostname() {
    const publicHostname = process.env.PUBLIC_HOSTNAME;

    if (publicHostname !== undefined) return publicHostname;

    switch (nodeEnv) {
        case "production":
            throw Error(
                "PUBLIC_HOSTNAME not set in production environment",
            );
        case "development":
        case "test":
            return "localhost";
    }
})();

const proto = (function getProto() {
    switch (nodeEnv) {
        case "production":
            return "https";
        case "development":
        case "test":
            return "http";
    }
})();

const publicUrl = `${proto}://${publicHostname}`;

export const info = {
    publicHostname,
    publicUrl,
};
