# Third-party notices

This notice is included in the public web build and Android package so the required copyright and permission notices travel with the distributed application.

## Component adaptations

- **Kokonut UI — Topo Background, Ink Background, Lightbox Grid, Scroll Index, Metric Card, Spending Ring, and Widget Grid.** Adapted from the [Kokonut UI source repository](https://github.com/kokonut-labs/kokonutui) and its component documentation. Topo Background remains static and non-interactive; Ink Background is lazy-loaded only after an explicit user action. Admin widgets receive published records rather than sample values.
- **Magic UI — Animated Beam, Animated Gradient Text, Highlighter, and Smooth Cursor.** Adapted from the [Magic UI source repository](https://github.com/magicuidesign/magicui) and component documentation. Motion is limited, respects reduced-motion preferences, and the decorative cursor keeps the browser pointer visible.

The FAQ keeps its existing accessible native accordion and data/state model; no Base UI package was added because it would duplicate that control and this app has no Base UI wrappers. Currency Transfer was reviewed but excluded: its built-in conversion, account, reference, and completion states are demo data, and AdoptaME has no verified transfer-settlement events to display. No OriginKit source or preview is redistributed.

The 3D adoption gallery is an original CSS implementation using AdoptaME profile images and links. It does not copy the locally catalogued OriginKit slider, whose redistribution terms are restricted.

## Kokonut UI — Topo Background

Source: [Kokonut UI](https://github.com/kokonut-labs/kokonutui), copyright notice from the provider's MIT license.

```text
MIT License

Copyright (c) 2025 kokonutUI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Magic UI — Animated Beam, Animated Gradient Text, and Highlighter

Source: [Magic UI](https://github.com/magicuidesign/magicui), copyright notice from the provider's MIT license.

```text
MIT License

Copyright (c) Magic UI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## rough-notation 0.5.1

Dependency used by Magic UI Highlighter. Source: [rough-notation](https://github.com/pshihn/rough-notation), copyright notice from the package's MIT license.

```text
MIT License

Copyright (c) 2020 Preet Shihn

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

