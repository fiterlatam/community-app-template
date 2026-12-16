(function (module) {
    mifosX.filters = _.extend(module, {
        prettifyDataTableColumn: function ($translate) {
            var prettifyColumnName = function (input, split) {
                var temp = input.split(split);
                if (temp[1] && temp[1] != "") {
                    return temp[1];
                } else {
                    return temp[0];
                }
            }

            var prettify = function (input) {
                if (!input) {
                    return input;
                }
                // E5-04: si la columna tiene traducción (las mismas claves que usa el wizard de PAE), se muestra traducida;
                // si no, se recorta el nombre técnico como antes.
                var translated = $translate.instant(input);
                if (translated && translated !== input) {
                    return translated;
                }
                var retVal;
                if (input.indexOf("_cd_") > 0) {
                    retVal = prettifyColumnName(input, "_cd_");
                } else if (input.indexOf("_cv_") > 0) {
                    retVal = prettifyColumnName(input, "_cv_");
                } else if (input.indexOf("_cd") > 0) {
                    retVal = prettifyColumnName(input, "_cd");
                } else if (input.indexOf("_cv") > 0) {
                    retVal = prettifyColumnName(input, "_cv");
                } else {
                    retVal = input;
                }
                return retVal;
            };
            // Las traducciones se cargan de forma asíncrona: el filtro debe reevaluarse cuando llegan o cambia el idioma
            prettify.$stateful = true;
            return prettify;
        }
    });
    mifosX.ng.application.filter('prettifyDataTableColumn', ['$translate', mifosX.filters.prettifyDataTableColumn]).run(function ($log) {
        $log.info("PrettifyDataTableColumn filter initialized");
    });
}(mifosX.filters || {}));
