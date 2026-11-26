import { Elysia } from "elysia";
declare const app: Elysia<"", {
    decorator: {};
    store: {};
    derive: {};
    resolve: {};
}, {
    typebox: {};
    error: {};
} & {
    typebox: {};
    error: {};
} & {
    typebox: {};
    error: {};
}, {
    schema: {};
    standaloneSchema: {};
    macro: {};
    macroFn: {};
    parser: {};
    response: {};
} & {
    schema: {};
    standaloneSchema: {};
    macro: {};
    macroFn: {};
    parser: {};
    response: {};
} & {
    schema: {};
    standaloneSchema: {};
    macro: {};
    macroFn: {};
    parser: {};
    response: {};
}, {
    get: {
        body: unknown;
        params: {};
        query: unknown;
        headers: unknown;
        response: {
            200: string;
        };
    };
} & {
    api: {
        get: {
            body: unknown;
            params: {};
            query: unknown;
            headers: unknown;
            response: {
                200: string;
            };
        };
    };
} & {
    api: {
        health: {
            get: {
                body: unknown;
                params: {};
                query: unknown;
                headers: unknown;
                response: {
                    200: string;
                };
            };
        };
    };
} & {
    api: {
        inngest: {
            [x: string]: {
                body: unknown;
                params: {};
                query: unknown;
                headers: unknown;
                response: {
                    200: Response;
                };
            };
        };
    };
} & {
    api: {
        v1: {
            auth: {};
        } & {
            auth: {
                signup: {
                    post: {
                        body: {
                            firstName: string;
                            lastName: string;
                            email: string;
                            password: string;
                        };
                        params: {};
                        query: {};
                        headers: {};
                        response: {
                            200: {
                                success: boolean;
                                message: string;
                                data: {
                                    id: string;
                                    telegramId: number | null;
                                    firstName: string;
                                    lastName: string | null;
                                    username: string | null;
                                    email: string;
                                    emailVerified: boolean;
                                    role: "user" | "library staff" | "admin";
                                    createdAt: Date | null;
                                    updatedAt: Date | null;
                                };
                            };
                            400: "Email already in use";
                            422: {
                                type: "validation";
                                on: string;
                                summary?: string;
                                message?: string;
                                found?: unknown;
                                property?: string;
                                expected?: string;
                            };
                        };
                    };
                };
            };
        } & {
            auth: {
                login: {
                    post: {
                        body: {
                            email: string;
                            password: string;
                        };
                        params: {};
                        query: {};
                        headers: {};
                        response: {
                            200: {
                                success: boolean;
                                message: string;
                                data: {
                                    id: string;
                                    telegramId: number | null;
                                    firstName: string;
                                    lastName: string | null;
                                    username: string | null;
                                    email: string;
                                    emailVerified: boolean;
                                    role: "user" | "library staff" | "admin";
                                    createdAt: Date | null;
                                    updatedAt: Date | null;
                                };
                            };
                            400: "Invalid email and password" | "Incorrect password";
                            422: {
                                type: "validation";
                                on: string;
                                summary?: string;
                                message?: string;
                                found?: unknown;
                                property?: string;
                                expected?: string;
                            };
                        };
                    };
                };
            };
        } & {
            auth: {
                verify: {
                    ":token": {
                        get: {
                            body: {};
                            params: {
                                token: string;
                            };
                            query: {};
                            headers: {};
                            response: {
                                200: {
                                    success: boolean;
                                    message: string;
                                    data: {
                                        id: string;
                                        telegramId: number | null;
                                        firstName: string;
                                        lastName: string | null;
                                        username: string | null;
                                        email: string;
                                        emailVerified: boolean;
                                        role: "user" | "library staff" | "admin";
                                        createdAt: Date | null;
                                        updatedAt: Date | null;
                                    };
                                };
                                400: "User not found" | "Couldn't verify email" | "Verification failed";
                                422: {
                                    type: "validation";
                                    on: string;
                                    summary?: string;
                                    message?: string;
                                    found?: unknown;
                                    property?: string;
                                    expected?: string;
                                };
                            };
                        };
                    };
                };
            };
        } & {
            auth: {
                me: {
                    get: {
                        body: {};
                        params: {};
                        query: {};
                        headers: {};
                        response: {
                            200: {
                                success: boolean;
                                message: string;
                                data: {
                                    id: string;
                                    telegramId: number | null;
                                    firstName: string;
                                    lastName: string | null;
                                    username: string | null;
                                    password: string;
                                    email: string;
                                    emailVerified: boolean;
                                    role: "user" | "library staff" | "admin";
                                    createdAt: Date | null;
                                    updatedAt: Date | null;
                                };
                            };
                            401: "Unauthorized" | "Invalid session";
                            403: "You don't have access to this resource";
                        };
                    };
                };
            };
        } & {
            auth: {
                "resend-verification-link": {
                    get: {
                        body: {};
                        params: {};
                        query: {};
                        headers: {};
                        response: {
                            200: {
                                success: boolean;
                                message: string;
                                data: {};
                            };
                            401: "Unauthorized" | "Invalid session";
                            403: "You don't have access to this resource";
                        };
                    };
                };
            };
        } & {
            auth: {
                logout: {
                    get: {
                        body: {};
                        params: {};
                        query: {};
                        headers: {};
                        response: {
                            200: {
                                success: boolean;
                                message: string;
                                data: {};
                            };
                        };
                    };
                };
            };
        };
    };
} & {
    api: {
        v1: {
            webhooks: {};
        } & {
            webhooks: {
                "auth-bot": {
                    post: {
                        body: {};
                        params: {};
                        query: {};
                        headers: {};
                        response: {
                            200: string;
                        };
                    };
                };
            };
        } & {
            webhooks: {
                paystack: {
                    post: {
                        body: {};
                        params: {};
                        query: {};
                        headers: {};
                        response: {
                            200: {
                                success: boolean;
                                message: string;
                                data: {
                                    receieved: boolean;
                                };
                            };
                            400: "Invalid JSON";
                            401: "Missing signature" | "Invalid signature";
                        };
                    };
                };
            };
        };
    };
} & {
    api: {
        v1: {
            "print-service": {};
        } & {
            "print-service": {
                status: {
                    get: {
                        body: {};
                        params: {};
                        query: {};
                        headers: {};
                        response: {
                            200: {
                                success: boolean;
                                message: string;
                                data: {
                                    id: string;
                                    createdAt: Date | null;
                                    updatedAt: Date | null;
                                    status: "active" | "inactive";
                                } | undefined;
                            };
                            401: "Unauthorized" | "Invalid session";
                            403: "You don't have access to this resource";
                        };
                    };
                };
            };
        } & {
            "print-service": {
                status: {
                    patch: {
                        body: {
                            status: "active" | "inactive";
                        };
                        params: {};
                        query: {};
                        headers: {};
                        response: {
                            200: {
                                success: boolean;
                                message: string;
                                data: {
                                    id: string;
                                    status: "active" | "inactive";
                                    createdAt: Date | null;
                                    updatedAt: Date | null;
                                };
                            };
                            401: "Unauthorized" | "Invalid session";
                            403: "You don't have access to this resource";
                            422: {
                                type: "validation";
                                on: string;
                                summary?: string;
                                message?: string;
                                found?: unknown;
                                property?: string;
                                expected?: string;
                            };
                        };
                    };
                };
            };
        } & {
            "print-service": {
                files: {};
            } & {
                files: {
                    get: {
                        body: {};
                        params: {};
                        query: {
                            pageIndex: number;
                            pageSize: number;
                            search?: string | undefined;
                        };
                        headers: {};
                        response: {
                            200: {
                                success: boolean;
                                message: string;
                                data: {
                                    rows: {
                                        user: {
                                            id: string;
                                            telegramId: number | null;
                                            firstName: string;
                                            lastName: string | null;
                                            username: string | null;
                                            email: string;
                                        };
                                        id: string;
                                        fileName: string;
                                        fileSize: number;
                                        fileType: string;
                                        pages: number | null;
                                        amount: number | null;
                                        sha256: string | null;
                                        pickupCode: string;
                                        uploadedBy: string;
                                        key: string;
                                        texture: "black and white" | "colored" | null;
                                        status: "pending upload" | "awaiting payment" | "in queue" | "upload failed" | "printed";
                                        createdAt: Date | null;
                                        uploadedAt: Date | null;
                                        paymentCompletedAt: Date | null;
                                        printedAt: Date | null;
                                    }[];
                                    rowCount: number;
                                    pageCount: number;
                                };
                            };
                            401: "Unauthorized" | "Invalid session";
                            403: "You don't have access to this resource";
                            422: {
                                type: "validation";
                                on: string;
                                summary?: string;
                                message?: string;
                                found?: unknown;
                                property?: string;
                                expected?: string;
                            };
                        };
                    };
                };
            } & {
                files: {
                    mine: {
                        get: {
                            body: {};
                            params: {};
                            query: {};
                            headers: {};
                            response: {
                                200: {
                                    success: boolean;
                                    message: string;
                                    data: {
                                        id: string;
                                        createdAt: Date | null;
                                        fileName: string;
                                        fileSize: number;
                                        fileType: string;
                                        pages: number | null;
                                        amount: number | null;
                                        sha256: string | null;
                                        pickupCode: string;
                                        uploadedBy: string;
                                        key: string;
                                        texture: "black and white" | "colored" | null;
                                        status: "pending upload" | "awaiting payment" | "in queue" | "upload failed" | "printed";
                                        uploadedAt: Date | null;
                                        paymentCompletedAt: Date | null;
                                        printedAt: Date | null;
                                    }[];
                                };
                                401: "Unauthorized" | "Invalid session";
                                403: "You don't have access to this resource";
                            };
                        };
                    };
                };
            } & {
                files: {
                    mine: {
                        ":fileId": {
                            get: {
                                body: {};
                                params: {
                                    fileId: string;
                                };
                                query: {};
                                headers: {};
                                response: {
                                    200: {
                                        success: boolean;
                                        message: string;
                                        data: {
                                            id: string;
                                            createdAt: Date | null;
                                            fileName: string;
                                            fileSize: number;
                                            fileType: string;
                                            pages: number | null;
                                            amount: number | null;
                                            sha256: string | null;
                                            pickupCode: string;
                                            uploadedBy: string;
                                            key: string;
                                            texture: "black and white" | "colored" | null;
                                            status: "pending upload" | "awaiting payment" | "in queue" | "upload failed" | "printed";
                                            uploadedAt: Date | null;
                                            paymentCompletedAt: Date | null;
                                            printedAt: Date | null;
                                        };
                                    };
                                    401: "Unauthorized" | "Invalid session";
                                    403: "You don't have access to this resource";
                                    404: "File Not found";
                                    422: {
                                        type: "validation";
                                        on: string;
                                        summary?: string;
                                        message?: string;
                                        found?: unknown;
                                        property?: string;
                                        expected?: string;
                                    };
                                };
                            };
                        };
                    };
                };
            } & {
                files: {
                    "get-upload-url": {
                        post: {
                            body: {
                                fileName: string;
                                fileSize: number;
                                fileType: "application/pdf" | "image/png" | "image/jpeg" | "image/jpg";
                            };
                            params: {};
                            query: {};
                            headers: {};
                            response: {
                                200: {
                                    success: boolean;
                                    message: string;
                                    data: {
                                        presignedUploadUrl: string;
                                        key: string;
                                        fileId: string;
                                    };
                                };
                                400: "Couldn't create file record";
                                422: {
                                    type: "validation";
                                    on: string;
                                    summary?: string;
                                    message?: string;
                                    found?: unknown;
                                    property?: string;
                                    expected?: string;
                                };
                                429: "You have too many unfinished uploads. Finish or wait for them to expire.";
                            };
                        };
                    };
                };
            } & {
                files: {
                    "get-download-url": {
                        ":fileId": {
                            get: {
                                body: {};
                                params: {
                                    fileId: string;
                                };
                                query: {};
                                headers: {};
                                response: {
                                    200: {
                                        success: boolean;
                                        message: string;
                                        data: {
                                            url: string;
                                        };
                                    };
                                    404: "File not found";
                                    422: {
                                        type: "validation";
                                        on: string;
                                        summary?: string;
                                        message?: string;
                                        found?: unknown;
                                        property?: string;
                                        expected?: string;
                                    };
                                };
                            };
                        };
                    };
                };
            } & {
                files: {
                    "confirm-upload": {
                        ":id": {
                            post: {
                                body: {
                                    texture: "black and white" | "colored";
                                };
                                params: {
                                    id: string;
                                };
                                query: {};
                                headers: {};
                                response: {
                                    200: {
                                        success: boolean;
                                        message: string;
                                        data: {
                                            id: string;
                                            fileName: string;
                                            fileSize: number;
                                            fileType: string;
                                            pages: number | null;
                                            amount: number | null;
                                            sha256: string | null;
                                            pickupCode: string;
                                            uploadedBy: string;
                                            key: string;
                                            texture: "black and white" | "colored" | null;
                                            status: "pending upload" | "awaiting payment" | "in queue" | "upload failed" | "printed";
                                            createdAt: Date | null;
                                            uploadedAt: Date | null;
                                            paymentCompletedAt: Date | null;
                                            printedAt: Date | null;
                                        };
                                    };
                                    400: "File has not been uploaded yet." | "Only PDF, PNG and JPG files are supported" | "File content doesn't match its declared type" | "Couldn't read this PDF (it may be corrupt or password-protected)" | "Unsupported page count";
                                    404: "This file either doesn't exist, is not owned by you or has already been confirmed.";
                                    409: "File was already confirmed";
                                    413: "File too large";
                                    422: {
                                        type: "validation";
                                        on: string;
                                        summary?: string;
                                        message?: string;
                                        found?: unknown;
                                        property?: string;
                                        expected?: string;
                                    };
                                };
                            };
                        };
                    };
                };
            } & {
                files: {
                    "payment-link": {
                        ":fileId": {
                            get: {
                                body: {
                                    email?: string | undefined;
                                } | undefined;
                                params: {
                                    fileId: string;
                                };
                                query: {};
                                headers: {};
                                response: {
                                    200: {
                                        success: boolean;
                                        message: string;
                                        data: {
                                            authorization_url: string;
                                        };
                                    };
                                    400: string;
                                    404: "File not found";
                                    422: {
                                        type: "validation";
                                        on: string;
                                        summary?: string;
                                        message?: string;
                                        found?: unknown;
                                        property?: string;
                                        expected?: string;
                                    };
                                };
                            };
                        };
                    };
                };
            } & {
                files: {
                    "mark-as-printed": {
                        ":fileId": {
                            patch: {
                                body: {
                                    deleteAfterConfirmation?: boolean | undefined;
                                } | undefined;
                                params: {
                                    fileId: string;
                                };
                                query: {};
                                headers: {};
                                response: {
                                    200: {
                                        success: boolean;
                                        message: string;
                                        data: {
                                            id: string;
                                            fileName: string;
                                            fileSize: number;
                                            fileType: string;
                                            pages: number | null;
                                            amount: number | null;
                                            sha256: string | null;
                                            pickupCode: string;
                                            uploadedBy: string;
                                            key: string;
                                            texture: "black and white" | "colored" | null;
                                            status: "pending upload" | "awaiting payment" | "in queue" | "upload failed" | "printed";
                                            createdAt: Date | null;
                                            uploadedAt: Date | null;
                                            paymentCompletedAt: Date | null;
                                            printedAt: Date | null;
                                        };
                                    };
                                    404: "File not found";
                                    422: {
                                        type: "validation";
                                        on: string;
                                        summary?: string;
                                        message?: string;
                                        found?: unknown;
                                        property?: string;
                                        expected?: string;
                                    };
                                };
                            };
                        };
                    };
                };
            } & {
                files: {
                    mine: {
                        ":fileId": {
                            delete: {
                                body: {};
                                params: {
                                    fileId: string;
                                };
                                query: {};
                                headers: {};
                                response: {
                                    200: {
                                        success: boolean;
                                        message: string;
                                        data: {
                                            id: string;
                                            createdAt: Date | null;
                                            fileName: string;
                                            fileSize: number;
                                            fileType: string;
                                            pages: number | null;
                                            amount: number | null;
                                            sha256: string | null;
                                            pickupCode: string;
                                            uploadedBy: string;
                                            key: string;
                                            texture: "black and white" | "colored" | null;
                                            status: "pending upload" | "awaiting payment" | "in queue" | "upload failed" | "printed";
                                            uploadedAt: Date | null;
                                            paymentCompletedAt: Date | null;
                                            printedAt: Date | null;
                                        };
                                    };
                                    400: "Couldn't delete file";
                                    404: "File not found";
                                    422: {
                                        type: "validation";
                                        on: string;
                                        summary?: string;
                                        message?: string;
                                        found?: unknown;
                                        property?: string;
                                        expected?: string;
                                    };
                                };
                            };
                        };
                    };
                };
            } & {
                files: {
                    ":fileId": {
                        delete: {
                            body: {};
                            params: {
                                fileId: string;
                            };
                            query: {};
                            headers: {};
                            response: {
                                200: {
                                    success: boolean;
                                    message: string;
                                    data: {
                                        id: string;
                                        createdAt: Date | null;
                                        fileName: string;
                                        fileSize: number;
                                        fileType: string;
                                        pages: number | null;
                                        amount: number | null;
                                        sha256: string | null;
                                        pickupCode: string;
                                        uploadedBy: string;
                                        key: string;
                                        texture: "black and white" | "colored" | null;
                                        status: "pending upload" | "awaiting payment" | "in queue" | "upload failed" | "printed";
                                        uploadedAt: Date | null;
                                        paymentCompletedAt: Date | null;
                                        printedAt: Date | null;
                                    };
                                };
                                400: "Couldn't delete file";
                                404: "File not found";
                                422: {
                                    type: "validation";
                                    on: string;
                                    summary?: string;
                                    message?: string;
                                    found?: unknown;
                                    property?: string;
                                    expected?: string;
                                };
                            };
                        };
                    };
                };
            };
        };
    };
}, {
    derive: {};
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: {};
}, {
    derive: {};
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: {};
} & {
    derive: {};
    resolve: {};
    schema: {};
    standaloneSchema: {};
    response: {};
}>;
export type App = typeof app;
export default app;
