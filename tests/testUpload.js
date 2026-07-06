// require("dotenv").config();
//    console.log(process.env.AWS_REGION);
// console.log(process.env.AWS_ACCESS_KEY_ID);
// console.log(process.env.S3_BUCKET_NAME);

// const { writeTransactionBackup } = require("../services/s3BackupService");

// (async () => {
//     try {
//         const result = await writeTransactionBackup({
//             userId: "test-user-1",
//             transactionId: "txn-test-001",
//             seq: 1,
//             prevHash: null,
//             hash: "dummyhash123",
//             transactionData: {
//                 amount: 100,
//                 currency: "INR",
//             },
//             auditLog: "Test backup from setup guide",
//             createdAt: new Date().toISOString(),
//         });
     
//         console.log("Upload succeeded!");
//         console.log("S3 Key:", result.key);
//         console.log("Payload:", result.payload);
//     } catch (err) {
//         console.error("Upload FAILED:");
//         console.error(err);
//     }
// })();

const path = require("path");

require("dotenv").config({
    path: path.resolve(__dirname, "../.env"),
});

console.log("AWS_REGION =", process.env.AWS_REGION);
console.log("AWS_ACCESS_KEY_ID =", process.env.AWS_ACCESS_KEY_ID);
console.log("AWS_SECRET_ACCESS_KEY exists =", !!process.env.AWS_SECRET_ACCESS_KEY);
console.log("S3_BUCKET_NAME =", process.env.S3_BUCKET_NAME);