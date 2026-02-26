const router = require('express').Router();
const ctrl = require("../controllers/artifact.controller");
const auth = require("../middlewares/auth.middleware"); 

router.post("/",auth,ctrl.createArtifact);
router.get("/",ctrl.getArtifacts);


//likes and comments routes
router.post("/:id/like",auth,ctrl.toggleLike);
router.get("/:id/likes",auth,ctrl.getLikes);


module.exports = router;

