
export const isAuth = (req, res, next) => {
    if(!req.session.user) {
        return res.redirect('/api/auth');
    };
    next();
}; 