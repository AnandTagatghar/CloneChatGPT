import "dotenv/config";
import connect_to_db from "./config/connect_to_db.js";
import app from "./app.js";

connect_to_db().then(() => {
  console.log(`Connection success`);

  app.listen(process.env.PORT || 3000, () => {
    console.log(`Listening at port: 3000`);
  });
});
