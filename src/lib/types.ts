

export type User = {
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
}

export type PrintFile = {
    id: string;
    fileName: string;
    fileSize: number;
    fileType: string;
    pages: number | null;
    amount: number | null;
    sha256: string | null;
    uploadedBy: string;
    key: string;
    pickupCode: string,
    texture: "black and white" | "colored" | null;
    status: "pending upload" | "awaiting payment" | "in queue" | "upload failed" | "printed";
    createdAt: Date | null;
    uploadedAt: Date | null;
    paymentCompletedAt: Date | null;
    printedAt: Date | null;
    user?: Omit<User, "role" | "createdAt" | "updatedAt"> | null
};

export enum PrintStages {
    SELECT,
    CONFIRM_AND_PAY
}