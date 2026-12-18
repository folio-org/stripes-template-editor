# Change history for stripes-template-editor

## IN PROGRESS

* `<TemplateEditor>` accepts a new optional boolean prop `plainText`. Like `editAsHtml`, it renders a simple `<TextArea>` instead of the Quill-based editor, but on every change the value is sanitized against an empty tag allow-list, stripping any HTML tags down to their text content. Intended for template bodies, such as SMS/text-message notices, that cannot render markup. Refs STTEDIT-3.
* A failed backend-rendered preview now shows the diagnostic returned by `mod-template-engine` below the generic message, and where the response carries a caret line, a short excerpt of the template around the error. Falls back to the generic message alone when no detail can be extracted. Refs STTEDIT-4.
* `<TemplateEditor>` accepts a new optional prop `previewSubject`. When set, the backend-rendered preview sends it as `header` and shows the rendered subject as a labeled line above the body, which then carries its own label. Omitting the prop leaves the preview and the request unchanged; the regex renderer is unaffected either way. Refs STTEDIT-5.
* `<TemplateEditor>` accepts a new optional prop `previewTemplateResolver`. When set, the backend-rendered preview sends it as `templateResolver`, so a template renders with the engine it is stored with instead of the backend's `mustache` fallback. Omitting the prop leaves the request unchanged. Refs STTEDIT-6.
* Update `react-to-print` to v3 for `react` v19 compatibility. STTEDIT-7.

## [3.6.0](https://github.com/folio-org/stripes-template-editor/tree/v3.6.0) (IN PROGRESS)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v3.5.0...v3.6.0)

* `<TemplateEditor>` accepts a new optional boolean prop `editAsHtml` (defaulting backwards-compatibly to false). When present and true, the editor is a simple `<TextArea>` with which the advanced user can edit the raw HTML of the template; when absent or false, the old behaviour of the Quill-based editor is used. Fixes STRIPES-974.
* Commit `yarn.lock` to avoid future supply chain attacks. Refs STRIPES-1016.
* Supply Personal Data Disclosure form. Refs STRIPES-1019.
* `<TemplateEditor>` accepts new optional props `previewRenderer` (`'regex'` | `'backend'`, defaulting backwards-compatibly to `'regex'`) and `previewContext`. In backend mode the preview is rendered by `mod-template-engine` (`POST /template-request/preview`) so Mustache loops and conditionals match the real message. Guarded by a `template-engine` 2.3 interface check (`stripes.hasInterface`) with a regex fallback; the interface is declared in `optionalOkapiInterfaces`. Refs STRIPES-1025.
* Add a Jest test setup (`@folio/jest-config-stripes`) and unit tests covering the new preview code; enable `jest-enabled` in CI. Refs STRIPES-1025.

## [3.5.0](https://github.com/folio-org/stripes-template-editor/tree/v3.5.0) (2025-03-13)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v3.4.2...v3.5.0)

* Only change `value` prop to `ReactQuill` if `DOMPurify` made changes. Refs STRIPES-953.
* Export `sanitize` function for module-level value sanitization. Refs STRIPES-953 also.
* Support `react-intl` `v7`, compile translations. Refs STRIPES-965.

## [3.4.2](https://github.com/folio-org/stripes-template-editor/tree/v3.4.2) (2025-01-14)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v3.4.1...v3.4.2)

* Only change `value` prop to `ReactQuill` if `DOMPurify` made changes. Refs STRIPES-953.
* Export `sanitize` function for module-level value sanitization. Refs STRIPES-953 also.

## [3.4.1](https://github.com/folio-org/stripes-template-editor/tree/v3.4.1) (2024-11-13)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v3.4.0...v3.4.1)

* Fix `DOMPurify` import. Refs STRIPES-947.

## [3.4.0](https://github.com/folio-org/stripes-template-editor/tree/v3.4.0) (2024-10-15)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v3.3.4...v3.4.0)

* upgrade `react-quill` version to `2.0.0`. Refs STRIPES-896.
* Push template content through DOMPurify to avoid XSS vulnerabilities. Refs STRIPES-908.
* Add a `bound` template option with template ID to fix the overflowing Link tooltip issue. Refs STRIPES-918.
* Sanitize template string before passing it to the editor component. Refs STRIPES-933.

## [3.3.0](https://github.com/folio-org/stripes-template-editor/tree/v3.2.0) (2023-10-13)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v3.2.0...v3.3.0)

* Should have possible handle disabled state for loop by passed function. Refs STRIPES-856.
* Bump Node.js to v18 in CI. Refs STRIPES-887.
* Support React v18. Refs STRIPES-886.
* Support react-intl v6. Refs STRIPES-885.

## [3.2.0](https://github.com/folio-org/stripes-template-editor/tree/v3.2.0) (2023-03-03)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v3.1.1...v3.2.0)

* Provide `@folio/stripes` `v8` compatibility. Refs STRIPES-849.

## [3.1.1](https://github.com/folio-org/stripes-template-editor/tree/v3.1.1) (2022-11-14)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v3.0.1...v3.1.1)

* Prefix UUIDs used for HTML `id` attributes to guarantee a non-numeric-prefix. Refs STRIPES-832.

## [3.1.0](https://github.com/folio-org/stripes-template-editor/tree/v3.1.0) (2022-10-25)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v3.0.0...v3.1.0)

* Correctly display numbers. Refs FOLIO-3250.
* Provide missing `aria-label` attribute to tokens button. Refs UICIRC-428.
* Correctly format `ol`/`ul` values. Refs STRIPES-810.
* use tab key to create indented lists. Refs UINOTES-134.
* Provide `@folio/stripes` `v7` compatibility alongside `v6`. Refs STRIPES-827.
* Use a unique DOM `id` per editor, allowing multiple editors simultaneously.

## [3.0.0](https://github.com/folio-org/stripes-template-editor/tree/v3.0.0) (2021-01-26)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v2.0.0...v3.0.0)

* *BREAKING* `@folio/stripes` `v6` compatibility

## [2.0.0](https://github.com/folio-org/stripes-template-editor/tree/v2.0.0) (2020-10-19)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v1.0.2...v2.0.0)

* *BREAKING* increment @folio/stripes to v5 (#12)

## [1.0.2](https://github.com/folio-org/stripes-template-editor/tree/v1.0.2) (2020-09-25)
[Full Changelog](https://github.com/folio-org/stripes-template-editor/compare/v1.0.0...v1.0.2)
