import { connect } from "mongoose";

export default async function connect_to_db() {
  try {
    await connect(process.env.MONGODB_URL);
  } catch (error) {
    console.error(`Error connecting to db: ${error.message}`);
    process.exit(1);
  }
}
