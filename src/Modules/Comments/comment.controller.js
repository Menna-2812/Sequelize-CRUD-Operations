import { Router } from "express";
import * as commentServices from "./comment.services.js";

const router = Router();

router.post("/", commentServices.createBulkComments);

router.patch("/:commentId", commentServices.updateCommentById);

router.post("/findORcreate", commentServices.findOrCreateComment);

router.get("/search", commentServices.searchComments);

router.get("/newest/:postId", commentServices.getNewestCommentsByPost);

router.get("/details/:id", commentServices.getCommentDetailsById);

export default router;
