
export const isAdmin = async (req, res, next) => {
    if (!req.session?.user) {
        return res.status(401).render('404', {
            message:'Not logged in'
        });;
    }

    if( req.session.user.user_role !== 'admin') {
        return res.status(403).render('404', {
            message:'Access denied'
        });
    };
    next();
};