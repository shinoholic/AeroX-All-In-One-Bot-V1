const { model, Schema } = require("mongoose");
 
let ghostSchema = new Schema({
    Guild: String,
});
 
module.exports = model("ghost", ghostSchema);

/*
*/

/*
: ! Aegis !
    + Discord: shinoholic
    + Portfolio: https://shino.bond
    + Community: https://discord.gg/8wfT8SfB5Z  (AeroX Development )
    + for any queries reach out Community or DM me.
*/
