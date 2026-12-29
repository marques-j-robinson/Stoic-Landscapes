import {
  S3Client,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const bucketName = getRequiredEnv("S3_BUCKET");

const region = process.env.S3_REGION || "us-east-1";
const endpoint = process.env.S3_ENDPOINT || undefined;

const accessKeyId = process.env.S3_ACCESS_KEY_ID;
const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;

// Credentials must either both be configured or both be omitted.
if (Boolean(accessKeyId) !== Boolean(secretAccessKey)) {
  throw new Error(
    "Both S3_ACCESS_KEY_ID and S3_SECRET_ACCESS_KEY must be configured together."
  );
}

// LocalStack uses explicit credentials.
// Production can use the AWS SDK's default credential provider chain,
// including IAM roles.
const credentials = accessKeyId && secretAccessKey
  ? {
    accessKeyId,
    secretAccessKey,
  }
  : undefined;

if (endpoint && !credentials) {
  throw new Error(
    "LocalStack requires S3_ACCESS_KEY_ID and S3_SECRET_ACCESS_KEY."
  );
}

export const s3 = new S3Client({
  region,
  ...(endpoint ? { endpoint } : {}),
  ...(credentials ? { credentials } : {}),
  forcePathStyle: Boolean(endpoint),
});

export async function deleteImage(imageKey: string) {
  await s3.send(
    new DeleteObjectCommand({
      Bucket: bucketName,
      Key: imageKey,
    }),
  );
}
