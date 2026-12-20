const {model, Schema} = require('mongoose');
 
let lockdownchannels = new Schema({
    Guild: String,
    Channel: Array
});
 
module.exports = model('lockdownchannels', lockdownchannels);

/*
*/

/*
: ! Aegis !
    + Discord: shinoholic
    + Portfolio: https://shino.bond
    + Community: https://discord.gg/8wfT8SfB5Z  (AeroX Development )
    + for any queries reach out Community or DM me.
*/
