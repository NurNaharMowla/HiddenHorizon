const router = require("express").Router();
const { Schema, model } = require("mongoose");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const Post = require("../models/Post");
const item = () => new Schema({ user: { type: Schema.Types.ObjectId, ref: "User" }, userName: String,
  place: { type: String, required: true }, text: String, rating: { type: Number, min: 1, max: 5 } }, { timestamps: true });
const Favorite = model("Favorite", item()), Review = model("Review", item()), Report = model("Report", item());
const safe = fn => (req, res, next) => fn(req, res).catch(next);
const own = req => ({ ...req.body, user: req.user._id, userName: req.user.name });

router.get("/favorites", protect, safe(async (req, res) => res.json(await Favorite.find({ user: req.user._id }))));
router.post("/favorites", protect, safe(async (req, res) => {
  const q = { user: req.user._id, place: String(req.body.place) };
  const removed = await Favorite.findOneAndDelete(q);
  if (!removed) await Favorite.create(q);
  res.json({ saved: !removed });
}));
router.get("/reviews/:place", safe(async (req, res) => res.json(await Review.find({ place: req.params.place }).sort("-createdAt"))));
router.post("/reviews", protect, safe(async (req, res) => res.json(await Review.create(own(req)))));
router.post("/reports", protect, safe(async (req, res) => res.json(await Report.create(own(req)))));
router.get("/reports", protect, adminOnly, safe(async (req, res) => res.json(await Report.find().sort("-createdAt"))));
router.post("/posts/:id/comments", protect, safe(async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, { $push: { comments: { userName: req.user.name, text: String(req.body.text) } } });
  res.json({ ok: true });
}));
module.exports = router;
