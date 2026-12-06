const { Router } = require("express");
const { getCallerIdentity } = require("../services/stsService");

const router = Router();

router.get("/identity", async (req, res) => {
  try {
    const identity = await getCallerIdentity();
    res.json(identity);
  } catch (error) {
    console.error("STS error:", error.name);
    res.status(500).json({
      error: "No se pudo consultar la identidad en AWS.",
      details: error.name || "Error desconocido",
    });
  }
});

module.exports = router;
