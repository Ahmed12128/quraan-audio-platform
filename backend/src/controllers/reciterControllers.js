export const getAllReciters = async (req, res, next) => {
    try {
      const { style } = req.query;
      res.status(200).json({
        success: true,
        data: [],
        meta: { style: style || null },
      });
    } catch (err) {
      next(err);
    }
  };