const {model, Schema} = require('mongoose');
 
let votesetup = new Schema({
    Guild: String,
    Channel: String
});
 
module.exports = model("votesetup", votesetup);

/*
*/

/*
: ! Aegis !
    + Discord: shinoholic
    + Portfolio: https://shino.bond
    + Community: https://discord.gg/8wfT8SfB5Z  (AeroX Development )
    + for any queries reach out Community or DM me.
*/
