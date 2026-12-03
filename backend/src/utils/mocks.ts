import fs from "fs/promises";
import { resolve, basename } from "path";

const MOCKS_DIR = resolve(process.cwd(), "mocks");

export const readMock = async <T,>(
    filename: string
): Promise<T> => {
    const safeFilename = basename(
        filename.endsWith(".json")
            ? filename
            : `${filename}.json`
    );

    const filePath = resolve(MOCKS_DIR, safeFilename);

    const content = await fs.readFile(filePath, "utf-8");

    return JSON.parse(content) as T;
};

export const writeMock = async <T,>(
    filename: string,
    content: T
): Promise<void> => {
    const safeFilename = basename(filename.endsWith(".json")
        ? filename
        : `${filename}.json`);

    await fs.mkdir(MOCKS_DIR, { recursive: true });

    const filePath = resolve(MOCKS_DIR, safeFilename);

    const json = JSON.stringify(content, null, 4);

    if (json === undefined) {
        throw new Error("Invalid JSON content");
    }

    await fs.writeFile(filePath, `${json}\n`, "utf-8");
};