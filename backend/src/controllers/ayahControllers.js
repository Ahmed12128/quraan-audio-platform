export const searchAyahs = async (req, res, next)=>{
    try{
        const { q = '', limit = 20, offset = 0 } = req.query;
        res.status(200).json({
            success: true,
            data: {
                query: q,
                limit: Number(limit),
                offset: Number(offset),
                total: 0,
                results: []
            },
        });
    }catch(err){
        next(err);
    }
};