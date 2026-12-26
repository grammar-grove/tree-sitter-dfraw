module.exports = grammar({
  name: "dfraw",

  rules: {
    source_file: ($) => repeat($._statement),

    _statement: ($) => choice($.bracket_statement, $.comment),

    bracket_statement: ($) => seq("[", $.parameter_list, "]"),

    parameter_list: ($) => seq($.declaration, repeat(choice($.separator, $._parameter))),

    _parameter: ($) => choice($.number, $.reference, $.string),

    // same as `reference`, different rule to give it different highlighting group
    declaration: ($) => /(?:VOLUME_mB)|(?:!?[0-9]*[A-Z][A-Z_0-9]*)/,

    number: ($) => /-?[0-9]+/,

    reference: ($) => /(?:VOLUME_mB)|(?:!?[0-9]*[A-Z][A-Z_0-9]*)/,

    // The first alternative is a quoted tile such as ':' or ']'.
    string: ($) => token(choice(/'[^\r\n]'/, /[^\[\]:\r\n]+/)),

    separator: ($) => /:/,

    comment: ($) => /[^\[\]\s]+/,
  },
});
