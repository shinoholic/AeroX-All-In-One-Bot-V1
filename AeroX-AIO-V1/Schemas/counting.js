const { model, Schema } = require('mongoose');

let countschema = new Schema ({
    Guild: String,
    Channel: String,
    Count: Number,
    LastUser: String,
})

module.exports = model('countschema', countschema);

/*
*/

/*
: ! Aegis !
    + Discord: shinoholic
    + Portfolio: https://shino.bond
    + Community: https://discord.gg/8wfT8SfB5Z  (AeroX Development )
    + for any queries reach out Community or DM me.
*/
