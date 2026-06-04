const express = require("express");
const router = express.Router();

const { createClient } =
require("@supabase/supabase-js");

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

router.post("/submit", async (req, res) => {

  const { name, email, message } =
  req.body;

  const { error } = await supabase
    .from("contacts")
    .insert([
      {
        name,
        email,
        message
      }
    ]);

  if (error) {
  console.log("Supabase Error:", error);

  return res.status(500).json({
    message: error.message
  });
}

  res.json({
    message: "Form Submitted Successfully"
  });

});

module.exports = router;