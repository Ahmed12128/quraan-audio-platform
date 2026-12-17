export const getAllSurahs = async (req, res, next) => {
    try {
      const { search } = req.query;
      res.status(200).json({
        success: true,
        data: [],
        meta: { search: search || null },
      });
    } catch (err) {
      next(err);
    }
  };
  
  export const getSurahPlayback = async (req, res, next) => {
    try {
      const { surahNumber } = req.params;
      const { recitationId, fromAyah, limit } = req.query;
      res.status(200).json({
        success: true,
        data: {
          surahNumber: Number(surahNumber),
          recitationId: recitationId ? Number(recitationId) : null,
          fromAyah: fromAyah ? Number(fromAyah) : null,
          limit: limit ? Number(limit) : null,
          ayahs: [],
        },
      });
    } catch (err) {
      next(err);
    }
  };