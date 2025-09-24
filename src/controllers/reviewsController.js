import {
  listReviewsByFilmId as listReviewsByFilmIdService,
  createReview as createReviewService,
  deleteReview as deleteReviewService
} from "../services/reviewsServices.js";

export async function listReviews(req, res, next) {
  try {
    const { id: filmId } = req.params;
    const limit = parseInt(req.query.limit) || 50;
    const offset = parseInt(req.query.offset) || 0;

    // Validation des paramètres
    if (limit < 1 || limit > 100) {
      return res.status(400).json({ error: "Limit doit être entre 1 et 100" });
    }
    if (offset < 0) {
      return res.status(400).json({ error: "Offset doit être positif ou nul" });
    }

    const reviews = await listReviewsByFilmIdService(filmId, { limit, offset });
    
    res.status(200).json({
      data: reviews,
      meta: {
        filmId: parseInt(filmId),
        total: reviews.length,
        limit,
        offset
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function createReview(req, res, next) {
  try {
    const { id: filmId } = req.params;
    const { author, rating, comment } = req.body;
    
    const review = await createReviewService(filmId, {
      author,
      rating,
      comment
    });

    res.status(201).json({
      data: review,
      message: "Critique créée avec succès"
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteReview(req, res, next) {
  try {
    const { id } = req.params;
    const result = await deleteReviewService(id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}