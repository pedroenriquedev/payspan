import crypto from 'crypto';

const KEY_B64 =  process.env.PLAID_TOKEN_ENC_KEY_B64;
if (!KEY_B64) throw new Error('Missing Plaid Token Enc. Key!');

const KEY = Buffer.from(KEY_B64, 'base64');

if (KEY.length !== 32) throw new Error('Plaid Token Key must decode to 32 bytes.');

const KEY_VERSION = process.env.PLAID_TOKEN_KEY_VERSION ?? "1";

const ALGO = 'aes-256-gcm';
const IV_LEN = 12;

export type EncryptedBlob = {
    v: string;       // key version
    alg: string;     // algorithm
    iv: string;      // base64
    ct: string;      // base64 ciphertext
    tag: string;     // base64 auth tag
};

export function encryptPlaidAccessToken(plaintext: string): string {
    const iv = crypto.randomBytes(IV_LEN);
    const cipher = crypto.createCipheriv(ALGO, KEY, iv);
    
    const ciphertext = Buffer.concat([
        cipher.update(plaintext, "utf8"),
        cipher.final(),
    ]);
    
    const tag = cipher.getAuthTag();
    
    const blob: EncryptedBlob = {
        v: KEY_VERSION,
        alg: ALGO,
        iv: iv.toString("base64"),
        ct: ciphertext.toString("base64"),
        tag: tag.toString("base64"),
    };
    
    // Store as a single string in DB
    return JSON.stringify(blob);
}

export function decryptPlaidAccessToken(encrypted: string): string {
    const blob = JSON.parse(encrypted) as EncryptedBlob;
    
    if (blob.alg !== ALGO) throw new Error(`Unsupported alg: ${blob.alg}`);
    
    const iv = Buffer.from(blob.iv, "base64");
    const ct = Buffer.from(blob.ct, "base64");
    const tag = Buffer.from(blob.tag, "base64");
    
    const decipher = crypto.createDecipheriv(ALGO, KEY, iv);
    decipher.setAuthTag(tag);
    
    const plaintext = Buffer.concat([decipher.update(ct), decipher.final()]);
    return plaintext.toString("utf8");
};