exports.create = (req, res) => {
    res.send({message: "create handler"});
};
exports.findAll = (req, res) =>{
    res.send({message:"findAll handlder"});
};
exports.findOne = (req, res) =>{
    res.send({message:"findOne handlder"});
};
exports.update = (req, res) =>{
    res.send({message:"update handlder"});
};
exports.delete = (req, res) =>{
    res.send({message:"delete handlder"});
};
exports.deleteAll = (req, res) =>{
    res.send({message:"deleteAll handlder"});
};
exports.findAllFavorite = (req, res) =>{
    res.send({message:"findAllFavorite handlder"});
};