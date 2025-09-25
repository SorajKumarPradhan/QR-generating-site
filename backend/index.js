const express = require("express");
const qrcode = require("qrcode");
app = express();
const PORT = 3000;
const z = require("zod");
const cors = require("cors");

app.use(cors());
const qrSchema = z.string().refine((val) => val.split(" ").length <= 20);
app.use(express.json());
app.post("/generate", (req, res) => {
  const response = req.body.url;
  try {
    const qrdata = qrSchema.safeParse(response);
    console.log(qrdata);
    qrcode.toDataURL(qrdata.data, (err, url) => {
      if (err) {
        res.status(403).json({
          msg: "qr code not generated",
        });
      } else {
        res.json({
          img: url,
        });
      }
    });
  } catch (err) {
    res.status(411).json({
      msg: "input is too long ",
    });
  }
});

app.listen(PORT, () => {
  console.log("server start on port 3000");
});
