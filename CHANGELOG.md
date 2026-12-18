# Changelog

## [4.4.8](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.4.7...v4.4.8) (2026-12-18)


### Bug Fixes

* About us page update - remove release version from Whats New section ([f99359c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f99359c0ae9420a6c50ce23504cf37f639c5b07d))

## [4.4.7](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.4.6...v4.4.7) (2026-12-17)


### Features

* Portal pages ([#227](https://github.com/cds-snc/cra-arc-upd-tbpc/issues/227)) ([f6590fb](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f6590fb98b5f24913ad4537f862e10d00c5e1cb0))


### Bug Fixes

* About Us page and tooltip updates ([8e5e87d](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/8e5e87dbf31b0079852b6364e6b9c338d885d483))
* About Us page content display and translation updates ([7946562](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/79465628b67da8c76e120bcfdca4641fd04044e3))
* Minor UI fixes ([d8ba590](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d8ba590b659c1e432eda212c1517bcc43785f6fc))
* Not Archived excluded from filter options ([9e15988](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9e15988053a02b6a1081ed64f4a32a098f3baeb7))
* Portal page minor bug fix ([4cecd83](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/4cecd8368eee9956f6ac5124347fc6d30115a0e4))
* Portal page notification and percent change hide ([7d76e42](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/7d76e42bd8ea8e7faaed8c7fd0bf9f361dd69d03))
* Portal pages feature minor updates ([60a7f2c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/60a7f2c58e5569ec0cfc6351cae67865d52638be))
* Portal pages tab fix ([e0ba763](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/e0ba7634e6bf08820af6da70706d7066452967ac))
* Portal pages translation update ([92e42f9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/92e42f9bf21fec10fa8cdf20d188b0ffc88a172c))
* Sorting fixed for columns with array values ([a2ce14a](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/a2ce14a463b6db20003052c65560a9dfd429b761))


### Miscellaneous Chores

* Use single source of truth for `TaskStatus` ([c1a8a71](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c1a8a71f0fa72ee8d83196d7610219f48d4dedac))

## [4.4.6](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.4.5...v4.4.6) (2026-12-02)


### Features

* Add bun script for getting en/fr HTML comparisons ([4cf3ab9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/4cf3ab99a119c9d774b80a17fbcdfc2e82f9e0ef))


### Bug Fixes

* Update feedback API requests to use string literal url filters ([652a396](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/652a396b98f9c4e4b488329545d96ea61eb518ac))

## [4.4.5](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.4.4...v4.4.5) (2026-10-21)


### Bug Fixes

* CVEs and `trustedDependencies` ([fd693c6](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/fd693c63ce0726bbfd2212f456e3f6ecafeb2d91))
* emSign vuln: Update uv version in Dockerfile; Override `certifi` version in pyproject.toml; Update node versions for good measure ([03633d3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/03633d386da7f6c16de54f99c7535e8c6bb3d3b2))

## [4.4.4](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.4.3...v4.4.4) (2026-10-06)


### Features

* Add live job counts to custom reports frontend ([c96f5ad](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c96f5ad97e3deb5de83fbb3a567471e4f53e6e33))


### Bug Fixes

* Reworked custom reports to avoid bad states causing a stuck process ([c96f5ad](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c96f5ad97e3deb5de83fbb3a567471e4f53e6e33))
* Set `autorun: true` on top-level custom reports processor ([b952f27](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b952f27688fb2aa5922d33c53f75c789eed67c9f))


### Miscellaneous Chores

* Bump Node.js version to 24.21.0 across workflows and Dockerfile ([16eade8](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/16eade8bea1e930e4b4ccb970fc20206e211c315))

## [4.4.3](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.4.2...v4.4.3) (2026-09-24)


### Features

* add scenario_id field to ux-test types and schemas ([87c52d9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/87c52d9f6b92f2df6258c93fa37d379d03ccda99))
* Audience subtype field added ([f655693](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f65569368fda3fa7d8135061359313141159eda2))
* Bun script for setting `is_archived` to all pages ([933a399](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/933a399272ac0c27080b6fd7f1111ca4f4889ee2))
* DuckDB dep for bun scripts ([57fe138](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/57fe138805fe0b4b5da4e35e765a5e96f9a7ff5a))


### Bug Fixes

* Add "Archived"/"Not archived" translations ([119c4d1](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/119c4d13fd04be54bdbee565b1f7d8b6e189fdb5))
* Add multiline column headers ([644bcc2](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/644bcc267d6c7835c3f5885c54b9b79d530bf90e))
* added audience subtype and translations updates ([224771e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/224771e0fc88d7cedad44355330cc200b8ada23b))
* Change logic of table exports to account for other array types ([5d23454](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5d234541941ac6891a5e979e7d84c4e27454539a))
* Don't set `is_archived` for 404s or redirects in bun script ([ff1bffd](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ff1bffdf9359eaf41f5c50a12e51c28185bb5a7a))
* Don't set properties that you want to unset ([f52662f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f52662f004b7157daf80b00a16e41884cf6da8f5))
* Fix for different Page status display on Pages-&gt;Home and Page details tabs ([4b06713](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/4b06713eb259615006798b97f2425ad43a8f068f))
* Improved top 50 KPI fix for calculating the correct number of Validation tests ([201bf87](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/201bf87867eb61eb9f7bcc724bf84f1a2680f3ff))
* Mongo connection config for bun scripts dep ([ff1bffd](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ff1bffdf9359eaf41f5c50a12e51c28185bb5a7a))
* pageArchiveStatus data table export ([40ae8f3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/40ae8f3e65b2a9076f024844eca914d04d31a7a9))
* Projects home table columns fixed width added ([ec202b5](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ec202b50f2388c14af978afc7c3f496cd7e3d0bd))
* Some typescript strict mode errors in urls.service.ts ([49b5f44](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/49b5f440e23c7e6b812f6cac770bd626e164dd25))
* Stop checking urls that have been 404s for at least 2 months ([49b5f44](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/49b5f440e23c7e6b812f6cac770bd626e164dd25))
* translations updated ([82504f7](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/82504f7c7170aa3eae889519bdf4e369a9b93266))
* Unique tasks tested since 2018 calculation, Tests completed since 2018 tooltip added ([b15cf33](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b15cf33716a759b19eb3a482f2eaaf529e2b65ee))
* Update logic for setting/unsetting `is_archived`/`is_404`/`redirect` ([49b5f44](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/49b5f440e23c7e6b812f6cac770bd626e164dd25))
* Update some build settings and fix build error for `upd-components` ([2631292](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/26312922a55325155a2d61bc258c36be199a7490))
* Update urls service to unset redirects & not update 404s unnecessarily ([ce6f431](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ce6f43141b8a60f0e501759427bbd6c09c87da32))
* Use consistent naming for is_archived/isArchived ([af67f0a](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/af67f0ae736b8be8126116d869bb99dedbc5aa32))
* Use label classes in filter select & make translation work ([7fef6fb](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/7fef6fb49d360cd17d15f8967c415acd6167de56))


### Miscellaneous Chores

* Misc page/archived status cleanup ([24a5caa](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/24a5caa11649cd459de5fdb4b8a5b15f435e32f6))

## [4.4.2](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.4.1...v4.4.2) (2026-08-25)


### Bug Fixes

* pages &gt; readability tab had 2 modals ([5138153](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5138153aaa304693640f889bad5779cc57920cef))

## [4.4.1](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.4.0...v4.4.1) (2026-08-18)


### Bug Fixes

* Set row group size to 5000 from 10000 for html snapshot parquet ([e8b3070](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/e8b30702c04ac6738c8360df708b5ef5c18b5a7f))

## [4.4.0](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.3.7...v4.4.0) (2026-08-15)


### Features

* add KPI and task monitoring cards to project summary ([2498969](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/24989697f01f9785278e9ad42fd4ba9e145c53ba))
* Project Details revamp (V2) ([#183](https://github.com/cds-snc/cra-arc-upd-tbpc/issues/183)) ([645e10b](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/645e10b064a84cd869b7adf098ed2a06c265b276))
* TMF performance scores ([f3071c6](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f3071c6a65b68527fcb6bcbe7f67d299c3b7a753))


### Bug Fixes

* improve TMF performance score handling and unscored state messaging ([b65be27](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b65be27bd4e2158045c0764aed2051f1731f12d5))
* Issue with unscored text ([2e20445](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/2e20445fb96c4dffcf0a099685db3fce57cfed72))
* reduce cache TTL from 12 hours to 4 hours across modules ([c31b5f5](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c31b5f530ff6e248dbd32dd818996e20808263dc))
* sentence-case Connected tasks label ([240c974](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/240c974b8d1553b98e641d2fbd7e7cd4eca4077c))
* TMF performance ranking details reorg ([cc996fe](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/cc996feba800cfb69e7fe7b69e3d4529d16419ec))
* translation copy/paste error ([d38a714](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d38a71470701307cfae4bb6f53d46fb774caa9bd))
* Use proper task ranking for overview top 50 tasks ([d0b008e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d0b008e87ea3bf0380cfca7bf9416d2ea1eda18f))

## [4.3.7](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.3.6...v4.3.7) (2026-06-17)


### Features

* add scenario_id field to ux-test types and schemas ([8dca22a](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/8dca22aea0186b5f1db76beeeffcacf39e27deed))

## [4.3.6](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.3.5...v4.3.6) (2026-05-19)


### Bug Fixes

* Add gap for SelectColumns, Filter and Export elements in a data table ([43dc767](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/43dc767a6fb9f82b087eef4dd49a7eb22b318365))
* Add gap-2 class for SelectColumns, Filter and Export elements gap ([aabfe12](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/aabfe12d4fdb0a3ebf64e618650c980985eb0728))
* COPS and SSE badges aligned in data table ([5881d1b](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5881d1b63bf75c0f12fbaadbc46501c3d2db767b))
* Correct npm install command and add verification URL for AWS SSO login ([2892dc9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/2892dc935e556ac0b5b71c100d4603ffca2f84a6))
* Export markdown renderer component from library entrypoint ([ecfff82](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ecfff8251b76f92edc1f7cc48178bc9003f709c1))
* Extracted AA Nest module into separate lib to fix build issues ([e1c32fb](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/e1c32fb14171394c604ee87a8d5fc04bf5c4d751))
* Freeze columns in data tables ([fc89f5d](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/fc89f5dc70bfbb1bcfa999786c7f8b10711936ec))
* GC TSS Report table updates - new Change columns for Completion, Ease and Satisfaction ([2feb56b](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/2feb56bbfdd02e960e2957c2eac1c72db00206ab))
* Make linting errors warnings, date formatting issue ([97d625a](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/97d625aa6889fc54a7342f4f38f04346464edd13))
* Mitigate more CVEs and fix linting error ([60fa08a](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/60fa08aa2876d5e1f55deed990c45fd100dc3023))
* Tasks link updated on "Tasks success by UX test" data table for Projects ([5909a20](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5909a20dedf088d4ccb856ec99ad28a844eec155))
* updated package-lock ([1f604d1](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/1f604d17939ec60d947d72962f9123b1435771d0))

## [4.3.5](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.3.4...v4.3.5) (2026-04-24)


### Features

* **mongo-parquet:** Create sample files from data files ([c2e4573](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c2e45732b718a0801774419492758c4decf6a8d9))
* Parquet ref sync implementation ([057108f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/057108fef2295e5288327b87c4449e9e1fc5be38))


### Bug Fixes

* **mongo-parquet:** Add safeguards to prevent issues if view date ranges are duplicated ([acfd0a7](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/acfd0a7ccea7637c8542510e55cd45d2cfa729c1))
* **mongo-parquet:** Don't prepend root dir path when uploading using list of paths ([acf1914](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/acf191416e52c95f8f2a40378e11d595cbe9671a))
* **mongo-parquet:** Fix sync_refs OOM crash ([b5827ab](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b5827ab1cbafcc59c85710e1791ec0c2efe9e94e))
* **mongo-parquet:** Set s3 as the default storage ([01d66df](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/01d66df4ec29499557f7f0dbf8d72ded0c0097f6))
* Set s3 as default in storage client ([5775a92](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5775a923b3049b97f9e40da2d6307ae24ea01967))


### Miscellaneous Chores

* Update devcontainer Dockerfile and config ([9bdc021](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9bdc021794d3b32bba6219300bf1498b65dc6292))

## [4.3.4](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.3.3...v4.4.0) (2026-03-26)


### Features

* avg time spent calculation in pages_view (python only) ([b43513f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b43513fcecd21acef9d7a286969914c4682ac509))
* Page Url to Page Id ([21f36dc](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/21f36dc16660200aed1965f665c7256d64c6b906))


### Bug Fixes

* average_time_spent in common ([33b2aef](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/33b2aeff063f0f7ca95d484d0185dbadb7881e3b))
* corrected role_type comparison to avoid skipping SSO login ([96628f3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/96628f3fe218bc76e31df8adc358ad72d030a5b3))
* update SBOM version ([c6b0272](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c6b0272768a28a8d5b5d6b97c6f8120369a106c3))
* update SBOM version ([cbf2aca](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/cbf2acacd3777cb217af9c0925792809710c7684))

## [4.3.3](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.3.2...v4.3.3) (2026-02-24)


### Features

* Add lazy compilation to webpack config to prevent build errors ([5df7f6e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5df7f6e28559143eb3acaeccd9efa83acd78ce4b))
* Add scripts for migrating parquet schemas ([73cc0c2](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/73cc0c2f19f47803cc6514bcd7e0c215bc08458e))
* Add utility function for reading a compressed json file and parsing it into memory as a stream ([83173b3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/83173b3e8ddd42ccd35739f6c81d80aa7f773135))
* **streams:** add Zstd compression and decompression for file streams ([f1fc757](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f1fc757c4b77307033c0a64a0be846172d56ee6e))


### Bug Fixes

* Added missing `console.time` call in overall.service ([998b7c3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/998b7c382a37ca3edd29a426b4beb74daebf37ff))
* Ensure proper filesystem permissions in docker images ([17eb76b](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/17eb76b20ba829637b39a2c40c8b7bba678b500a))
* **mongo-parquet:** Add remote_container parameter to StorageClient and main function to properly set the remote container name ([5a38e16](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5a38e162542e90875a70640a74028339a69878b8))
* **node-utils:** Update jest configuration for using swc ([20efed8](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/20efed8d42e3c5d3bedb9bd5a6eb4c6e604bf3ff))
* Prevent throwing error if searchterms are empty ([32b09a0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/32b09a08d2a8fe839ae7054783c6f5b157cbdff8))
* Remove duplicated property in db-cli webpack config ([97156c8](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/97156c810ba29d3d3dda8802e616bbed656dd360))
* Restart ECS if workflow if Dockerfile changes ([9bf4ce0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9bf4ce0bf8650fc34f0ee73a3ad3427d37f929d4))
* Set proper permissions for aws global-bundle cert ([c7bbd57](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c7bbd57096576d90782301d8399d17253a0bd8a8))
* **storage client:** Allow decompressing even if model is set to `compress: true` ([eeeb013](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/eeeb013a4a13000e76eefc73c3307203ff70e1e1))
* Use user/group ids instead of names in dockerfile ([b1418f4](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b1418f44283bd70171890ffe275d925c7d2102bc))

## [4.3.2](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.3.1...v4.3.2) (2026-01-28)


### Bug Fixes

* WOS Kpi fixes - label and calculations ([2021acb](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/2021acb061685aa86e1ce10376d3f2108405ef8f))
* WOS Kpi fixes - label and calculations ([f1c63c7](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f1c63c73b21eab0cdae411a110921cf51c50874d))

## [4.3.1](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.3.0...v4.3.1) (2026-01-28)


### Bug Fixes

* Bump version to create a release ([d39de34](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d39de348b1599f3f5138e3668627057ee81d7d0a))

## [4.3.0](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.0.4...v4.3.0) (2026-01-27)


### Features

* add Conversational AI referrer type metric ([b1626fc](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b1626fc6ea31bf3e5eb053530f6a60cd4559a346))
* Add new wos_cops field across the project ([3300dd5](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/3300dd507ab9adadc0d05c9a9efe5196ecb884a8))
* tmf ranking ([9d78e18](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9d78e18c03e2fe7ade5c0c1e4b10c48b44ddb10d))


### Bug Fixes

* Add convo ai referrer type to page metrics mongo-parquet schema ([a59fddc](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/a59fddcdb12a94e81f01907087574790c03d6400))
* Add User-Agent header to HTTP client ([81b2d52](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/81b2d52389f52788040d245c16e53fc0ae0e03b9))
* Change HTTP client user-agent to avoid blocking ([c8f5854](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c8f58542edd81d5fce4f85676b7832954451e729))
* Projects empty state, tooltip updates ([32a0f68](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/32a0f68e1be463e4e2d3e2baf1578c49e8158d95))
* Revert Call drivers notification message ([9b89df6](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9b89df6a1abecd8c8bdf21b55eba63e32bc324a6))


### Miscellaneous Chores

* Move TMF ranking code to a separate file ([df2356c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/df2356cc2d7f3566effcddb3e76d9b26bea19025))


### Code Refactoring

* Improve/cleanup types and consolidate logic for TMF ranking ([b135b1c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b135b1cd0b967ffc6605a114c8311eba41854af2))

## [4.0.4](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.0.3...v4.0.4) (2026-01-16)


### Bug Fixes

* Use S3 client for `copyFromUrl` if source is in S3 ([98623b4](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/98623b4199543a2990a0d3b296ab9d53333bbef0))

## [4.0.3](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.0.2...v4.0.3) (2026-01-15)


### Bug Fixes

* Add 5 minute timeout to prevent hanging process in update-db-task ([7e3d7c3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/7e3d7c35d81dcc02d94ddefbb1bc6da10233c5e9))
* Omit content-md5 from copy operation & automatically renew aws credentials ([97adcc3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/97adcc348576d0e0b888ef1a11d903375a995d5d))

## [4.0.2](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.0.1...v4.0.2) (2026-01-14)


### Bug Fixes

* Catch and ignore errors when blob metadata exceeds size limit ([d661d74](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d661d745ab846fb32cab197af6dd4cb4eb9b3239))
* Prevent node process from hanging during db updates ([2fcf132](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/2fcf132da1f057a64ed6a17ff8aaf45b2f6caea8))
* Weird import issue causing db-scripts to error ([7b4d3bb](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/7b4d3bbc186d1b2df603b8e307768bb126cd0976))

## [4.0.1](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.0.0...v4.0.1) (2026-01-12)


### Bug Fixes

* filter out empty search terms to avoid throwing an error in overview ([0037577](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/0037577eeb34e19997b271df314a0402dcce2f98))
* filter out empty search terms to avoid throwing an error in overview ([447d50f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/447d50fb6791e14a316baebd41a568d4535672d9))
* Remove unnecessary import in db-update-task causing strange issues ([f4119dc](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f4119dc3ddde83ccb2ff3cc83a2cf4ebeceb1085))
* Skip uploading svg attachments for projects and reports ([b3de6aa](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b3de6aaf5fa0b6f017f05c4dbbf97f3e02589093))
* Use proper GSC secrets and path for staging actions ([700b04e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/700b04e4435dc03178952111ef8e7357dbe04918))

## [4.0.0](https://github.com/cds-snc/cra-arc-upd-tbpc/compare/v4.0.0...v4.0.0) (2025-12-17)


### Features

* "most relevant"-&gt;regular comments for pages/tasks/projects ([2dcdb6f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/2dcdb6fe47884ed3c59323acfa5a6ed5a53d085c))
* Add .dockerignore for mongo-parquet context ([56a0165](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/56a0165c1cec7f654b8d86165f2c1ebe14fba11a))
* Add `sync-parquet` & `recalculate-views` to mongo-parquet + typing improvements ([fec2984](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/fec298432e251aad563b889d20f1c66f742fc936))
* add a CloudFront origin for documents from the data bucket ([3937f76](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/3937f767aeaa27beebed3ee0564c3cc9c76274ae))
* add a CloudFront origin for documents from the data bucket ([c6dddc0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c6dddc01030c22a7451a05330929fc9e28d7fc29))
* Add bash script and dockerfile for update-db ([1997431](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/1997431b7b670bcc22a0ae55dddca97dd4a1a7bf))
* Add bash script to run ECS tasks ([5ba918b](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5ba918b14e4e042c112b3776b93a54387e1075f3))
* Add bun script for python date range tests ([6d04b8d](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6d04b8d83e485f02f386b5bc6090c27dbea85114))
* Add data-import to Docker build/publish action ([a0acf00](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/a0acf0043e3397c0fb17d4da7b60fcfb5ae7d430))
* Add Dockerfile for data_import ECS task ([1937204](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/193720474eaf7d2343b56c64ca7e84e2bde6d128))
* Add DocumentDB config to DB module ([20429c8](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/20429c87ee6b0227be94f55ccc40c9f48fca1178))
* Add DocumentDB config to DB module ([00aa516](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/00aa516fc0381df83998d6e958b98b36acbc5230))
* Add GH action to run data_import ECS task ([eae0cf4](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/eae0cf4f3da9877548f1b46baad7f09bfa2c7265))
* Add modified nx-cloud-main action ([e4d2a09](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/e4d2a092ebe17dc1cb61e0fc4635ca5034630c0a))
* Add modified nx-cloud-main action ([79db2cf](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/79db2cf890348ebbf91e56fdcef06c9fc025ddf8))
* add necessarry files for creating a local s3 bucket. ([f912e11](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f912e11ec7678774b706def219e03d5a96358140))
* add PAGESPEED_API_KEY to environment variables in workflows and configuration ([00bae96](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/00bae964f3a3e0d205a16c03786fbf8dca69ac03))
* Add partial s3 compat to duckdb lib ([987e668](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/987e6680489bb25344c3f51925bc1209e00df46f))
* Add permissions for GitHub Actions workflow ([ccfc4e0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ccfc4e0dbb467c5622ba3d196adb00ac354bc6c2))
* Add reusable GH Actions workflow for running ECS tasks ([313ee5c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/313ee5cf7a6afd7989a9e0a49ec38f5696d5d602))
* Add route53 module to tf plan/apply workflows ([c9dc32a](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c9dc32abfcb7fd80dfd4c41c834b8d2478cf1787))
* add run-task script and update Dockerfile to use it ([772759f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/772759f08fa88a412010a4234b6a96ce73650190))
* add run-task script and update Dockerfile to use it ([24ad801](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/24ad8014296a2e1a6262fa151100270a393bcbf1))
* Add separate route53 Terraform module ([0396a7f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/0396a7f5f058ecd8d8441832fd5b9445a8b9ce36))
* Add Terraform and GH actions for s3 web files ([6147197](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/61471973e4c6afad3643e4cee8f20f6e62203cff))
* Add Terraform config for SSM ([75f7958](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/75f795887ca86a39941fe8c89579ddb836864891))
* Add Terraform for API Gateway ([eed0e81](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/eed0e81e7ef87ea6b78695efdaa7ba2021bff8f2))
* Add Terraform for data_import ECS task ([5ed11df](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5ed11df3b48c3149b44df0d77006828f501c1344))
* Add terraform for ECS ([858ba7c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/858ba7c63240dfe5e1392b1e5222f7c432aae01e))
* Add terraform for ECS load balancer ([c78ebf0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c78ebf0303c2ea7ad35c7a26d9997bfd9c5bfcc0))
* Add Terraform for update_db scheduled ECS task ([b79b9ca](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b79b9cae9ec8c015c1f5d24ce62fe582c28d06b2))
* Add Terraform for VPC & S3; Remove IAM ([13ded9e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/13ded9e39b9237775243aaba59f019f148ee17b6))
* Add Terraform for Web (Cloudfront + Route53) ([6e814c6](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6e814c673ea713a8f519d53cf48e5cbe7ab555c3))
* add time limit to url updates; lots of cleanup ([0774675](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/07746750d07a680899dc92daf109cd9e444b15e8))
* Add update-db to CI workflows ([31507eb](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/31507ebed05e24b072276d07e383cd674d543d62))
* Add update-db-task app, to use for scheduled ECS task. ([0e287d3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/0e287d35aad3cbf1988d647b477073c01d78d4cf))
* aws-sso ([c31568a](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c31568a54c4e7e02a3365c4210a5242a34cb3746))
* aws-sso ([dcf7f6d](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/dcf7f6dcc60a199876b916a7af49381dc186ffd1))
* compress API responses ([6285490](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6285490837c6a6f257b45c91b1091eb21420733b))
* create terragrunt lock & add cache to git ignore. ([7af26fc](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/7af26fc8729781f9c92fb8b4bfd698d40f005bb3))
* create tf apply/plan workflows for staging. ([03431a0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/03431a09d3f942d92ef113b0261f066ddf64116a))
* create tf apply/plan workflows for staging. ([41ff6d5](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/41ff6d5ef953931a11aa98016eba24ce70ae1554))
* display error on overview instead of infinite spinning wheel ([9bf9740](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9bf97401ad95b133f8d73ff85d54e0c1aa3e4f36))
* ECR Terraform ([562f88c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/562f88cc4ab7114d7551d56ce3e471c59cdaa4b2))
* ensure index creation on application startup ([9e5fd5f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9e5fd5f9c8e3fffdc5dfb79363bc8f1290f1129c))
* Modify CI workflows to handle running out of NX free trial credits ([#79](https://github.com/cds-snc/cra-arc-upd-tbpc/issues/79)) ([26545e1](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/26545e1da500cfb1f92d87dbfa2a6923f3a9ed7f))
* Modify CI workflows to handle running out of NX free trial credits ([#79](https://github.com/cds-snc/cra-arc-upd-tbpc/issues/79)) ([da1a12f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/da1a12f86ac53e3df970e5c8d50dd82aae322d89))
* mongo-parquet improvements/overhaul ([22562e9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/22562e97f86d6874e7ba75eb9d1182f344231b2d))
* Overview most relevant comments -&gt; list of comments ([a889708](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/a889708e247846b09fee04543c648d3afeabfddd))
* SSM Terraform ([#25](https://github.com/cds-snc/cra-arc-upd-tbpc/issues/25)) ([388cbde](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/388cbde0fbbf33c49ae76ab382dd0bae9484cc73))
* Terraform for DocumentDB ([75824ce](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/75824ce17914a2df36e88fe4adfd4f54c07d1444))
* Terraform for Elasticache ([137cce2](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/137cce2c1f3523759becd708f915637a15c3a0a7))
* Unified storage client for Azure Blob Storage and S3 ([eeb0801](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/eeb0801348e92fde428d2f11ee20cd61ae7b154c))
* update aws-sso script to set credentials in config file ([dbb669f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/dbb669fe7d7e4c06302567efcff0e4d293712caf))
* Update documents/attachments to have flexible storage locations ([f92bbdb](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f92bbdbe2ffc9e90fefab88f2585691ba9a855c8))
* Update documents/attachments to have flexible storage locations ([076f705](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/076f7056dc8a731513ec939b0c8fac5934cbbab1))
* Update Github Actions for TF plan/apply ([48af8d1](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/48af8d1fe38682c858a9fffdb8ea6fc72fe69d45))
* update S3 module and add billing tag input ([eaf0927](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/eaf0927d63c34b883f9dbcc89c4f1bcb02a3a914))
* Update web files workflow to handle NX Cloud being unavailable ([c4ec7f3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c4ec7f3af6ff115213e30a21fa5cccee48aa03f4))
* Update web files workflow to handle NX Cloud being unavailable ([542bdb3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/542bdb327dcd7f12548e5230ede30380ab0ff59a))
* Upgrade DocumentDB engine version to 8.0.0 ([213fa63](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/213fa6316b8ed366f2ed16e12876b0bd96dd3982))
* use mongo-parquet for views recalculation ([97107f7](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/97107f73c9691810baec9a7f2731a5c166f7fad3))


### Bug Fixes

* @swc/jest config for blob-storage lib ([c7bc9d9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c7bc9d95ea43d01985bc772ec600f854e4ee6d43))
* `import type` to prevent build error ([804d27e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/804d27e83461880f232166e729dc4e4686240d11))
* `null` page ids throwing error in airtable service ([9854c2d](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9854c2d222b0395231b1f2be8648dca3bccc84f6))
* Add explicit IAM policy effect to satisfy conftest ([f9a2149](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f9a2149adee1abdc545a79e24aeee2c491ebe302))
* Add missing environment variables to s3 upload action ([6646489](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/66464894c7fc3183c2df677bc8710b2c636186be))
* Add missing environment variables to s3 upload action ([480c745](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/480c7457a40ae5ba9b6dcedb410ecd04be2d9f4e))
* Add mock hosted_zone_id ([ec4762c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ec4762cf1c3d104edac49c2673befab34b3cd226))
* Add permissions for GitHub Actions workflow ([5026faf](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5026faf534a8123e912f90b5afbd29fb696839a3))
* allow start date to equal end date in mongo-parquet date range iterators ([1d5036d](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/1d5036df55aa586fd48f1ae7f396f2f1b958cd30))
* allow start date to equal end date in mongo-parquet date range iterators ([1518f0f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/1518f0ff97030e2959137cc5ab8d2c5ae545b2c0))
* auto-refresh aws credentials in duckdb client ([6b1010e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6b1010e472640bdc17f9d023e5b9496b2ffae644))
* Cannot read property of `undefined` in activity map service ([3234ff2](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/3234ff2d838ed5419fb2fd913be3676758705efc))
* Correct logic for 'Last 52 weeks' date range + add tests ([6b9eaf5](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6b9eaf5ae6998d9658d34b4c02f7a67edaebfec0))
* Custom Filter to utilize getEventValue() method ([67694c5](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/67694c578b6bb4d985f6b1faafa43b20c0b2232b))
* directory location ([51f4347](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/51f4347378fba1e27b984af8a446d7a469bb28fc))
* don't add protocol to "external" links if they're relative paths ([05d0a08](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/05d0a089a9cadefab1dcff575d9388d00ca60059))
* don't throw error if aws cli path doesn't exist ([d1a36da](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d1a36dae040450a0acb9c204272eede61210bde7))
* don't throw error if aws cli path doesn't exist ([8fd800f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/8fd800f446e1da8b1f131d8c6b9b2d3030a5596c))
* don't throw error if aws cli path doesn't exist ([879d4a4](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/879d4a4703150e2a5725b1af1f993e3c4b9cba58))
* Ensure proper private key format for GCS client & small type fix for AA client ([6773a61](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6773a613cb96d7c92cdf34321a7a9de2b0fd0018))
* ensure S3 storage in data import and update-db tasks ([b989683](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b989683519e51953b17b3d014e771173009ebb67))
* ensure S3 storage in data import and update-db tasks ([63bde0e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/63bde0e5ead530a8be769adff5b2458cdd6b1bf4))
* ensure stealth `undefined` arrays don't throw errors in comparison functions ([480412c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/480412cbab171f3bd2e07c47fd6fafc0a644c10b))
* explicitly list versioning should be false ([4fd9d67](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/4fd9d67f3549f31746fa687ab15ee85fbd881445))
* Fix issues with remote storage client ([8216561](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/821656186b37cd2a2b78baa588068988bf93765e))
* Formatting of data-import Dockerfile to prevent parsing issues ([6b5c8e6](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6b5c8e61da0a6eb59b5b8feeb3ef0e7056b7c709))
* GCTSS institution filter ([ba87669](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ba876699a59e808ec530aaa09dc8395cce783bfa))
* GCTSS institution filter ([120e8c9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/120e8c97060188adacf0c23401c5c4aa3a01b48c))
* Get DOCUMENTS_URL env variable at runtime ([e7e17c8](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/e7e17c86a950965b66e240ea1a670e81fd9d12a6))
* get PageSpeed API key at runtime ([9c36c8e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9c36c8eae18bcc557f0b7adb265261acc6de72d8))
* get PageSpeed API key at runtime ([7c79aec](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/7c79aec7f6920c3217b89d4446c47524cefdf1ae))
* include response size threshold for compression ([bccdaf4](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/bccdaf45c24b7d01df08c21da27f62d5d237586a))
* Increase Node max-old-space-size for db-updater ([ccc6cae](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ccc6cae1d06500201dc5a02fac64cb05ee69b156))
* Increase update-db node heap size to prevent OOM issues ([b5227b3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b5227b389e49111386923c264e053a3de9730b5e))
* Indexes and hash added/fixed to work with documentdb ([8b55360](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/8b5536047566e659b4ef1c9112a4cf1e2e770c81))
* Indexes and hash added/fixed to work with documentdb ([f8c00c0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f8c00c027e0f47eaf3cca5581455d59fc2635d45))
* initialize PageSpeed client after ConfigModule ([1442b7c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/1442b7c84c24d1e4b07b598c74370c7094e8a3c4))
* initialize PageSpeed client after ConfigModule ([fec796f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/fec796f37cd1d7b2af87c42ef41eb9a8f61d0eff))
* Issues in remote storage clients/duckdb-lib ([fdb4346](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/fdb4346f2b66c8c412e964360ca23a00dbe0c00c))
* load frontend data only for current section ([79be056](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/79be0560d90f6f91cb65894b7f18eb029bf7ee47))
* Make `run-ecs-task.sh` executable ([e5045ee](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/e5045eefe7ab39cdc884c78bf621c93d65d3b894))
* make fmt ([d6d2f71](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d6d2f71c8ccee39a73d990143ff23a644c77565f))
* Make type checking more strict in db-update and fix type issues/improve types ([90235e8](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/90235e8eb6708774dcc774610da6fddbae3832e8))
* Mark DocumentDB and Elasticache endpoint outputs as `sensitive` ([8c18eb0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/8c18eb0f70b80d02972429f4c8659bb70d3b096c))
* Migration-related compatibility fixes ([7bf1b4e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/7bf1b4e6bf63b811c47a3fc60ccd86ac54e01a2d))
* Migration-related compatibility fixes ([5b1803c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5b1803cae65a30b693608d1c172287eee0f8733d))
* Migration-related compatibility fixes ([c8901f8](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c8901f831c186f4e7861a3fe26c69c42c8d19466))
* minor improvement to overview searchterms query ([31242ff](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/31242ff1d38cf7cad93179151a81ba37441211e5))
* minor style discrepancies ([91fd5d7](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/91fd5d7f917b0053e487a515fda5c5455e2fc0e7))
* minor style discrepancies ([d9dafaa](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d9dafaaadbeaceaae3997e70c2b9c185444559e9))
* missed local variable renaming ([eff05ba](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/eff05ba1723b32e53871382faa5cd67bf308b19a))
* Missing inputs and empty file ([9b2e596](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9b2e5968ffa8040d7aed38d1ad01428228f18292))
* Modify VPC config to allow requests from CloudFront ([96c6686](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/96c66863dc469049b6921a7fca8b977130c29340))
* mongo-parquet download issues & add min_date option ([d464e11](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d464e119b43a8ecb904297f1322c3deaea7073f9))
* mongo-parquet download issues & add min_date option ([cf88eb1](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/cf88eb12985707caf0ec671b9d814df5669f67c0))
* mongo-parquet sync paths ([9759037](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/97590375039e7f5e9de5d78a498c3f80e644cb27))
* mongo-parquet sync paths ([ebd6af3](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ebd6af37c84b2f07c5a12d6341a083d4ab4bec1d))
* mongo-parquet sync paths ([04e448f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/04e448f35a806cc373630b249512dbd196e3d202))
* **mongo-parquet:** include secondary files in `download_from_remote` ([13b5a52](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/13b5a52a81b04bb34cb390fb91cddb03347f175e))
* **mongo-parquet:** include secondary files in `download_from_remote` ([1cb10f5](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/1cb10f55ec3a36cde6718ca0e59eac6b243972d8))
* **mongo-parquet:** include secondary files in `download_from_remote` ([4772e01](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/4772e01fc473dc11f2f825fadf2c1699fd271cf5))
* **mongo-parquet:** unintended sampling in incremental sync ([3aa2b14](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/3aa2b14249d195b3d09839102a8f982e20e6708b))
* more sync issues ([96c3aa0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/96c3aa023e7839048e2dbedd497fa3649251c91c))
* more sync issues ([3a8196f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/3a8196f7120455b55f9c91c20cfb433d1e76ebe0))
* more sync issues ([91140d2](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/91140d2ab8750cdf163b6b4fd71ca64a46b16806))
* parquet sync error for partitioned collections ([98963e1](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/98963e12e189032c7ab445dac11bb78122da44cc))
* parquet sync error for partitioned collections ([f997b16](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f997b161c37f5990d340c0026f364074139459ac))
* parquet sync error for partitioned collections ([c686121](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c6861214d7805c18a950d51162e4c3ab02ad83df))
* path issues in mongo-parquet sync ([bad394a](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/bad394a8ceb10f45a1fe45e26e27479606e381ea))
* path issues in mongo-parquet sync ([f5c19ca](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f5c19ca455f5fed25e1cc57ad8d4aa7c422024ba))
* path issues in mongo-parquet sync ([f231d8f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f231d8ffc30e05826aacf088782ed1dcdff1f4ea))
* Prevent auto-recalculation of views without explicit env var ([306fef5](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/306fef557f6bebda068be06ea0663ffea3dc1bfc))
* prevent caching of custom report status ([92d4373](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/92d437334dd4dc816c4f5339ccbe2a0fe0ffba25))
* prevent caching of custom report status ([8fc3395](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/8fc33955cb9b9cd9b15bc1a9004f11d7487d8c37))
* prevent duckdb azure extension throwing an error ([4b02161](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/4b0216140c237f3f6cbe2c94244c9a51d2df73c9))
* prevent duckdb azure extension throwing an error ([159111d](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/159111d478ca56d5d3793e5260d77a5c43bbd4bc))
* Prevent error from empty AA search terms ([7c632f0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/7c632f0a905eb90bc0817c1403c622990f008cc8))
* Prevent radial bar component from throwing an error ([e2e0d23](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/e2e0d2377c83fb1ca25933d0b40c577ee98a76eb))
* properly format duckdb table remote path ([ee8a206](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ee8a2067d5444732027ac7eeb50e4ff1363e1585))
* properly login with admin role if credentials exist but are expired ([0f95007](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/0f95007c0ec7cc01ebd0fc07c37e380bac35b26e))
* properly set up NestJS DI to deduplicate DbService instances ([57d6c42](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/57d6c4202e7d377ca37f5227fc5f3ffc544c0e48))
* release-please ([c5ce94f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c5ce94ffedc65c85cf00fc698f96f5b0a32d2c9a))
* release-please ([60ecd5d](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/60ecd5d49f6e081be5d62b09e1b95174b22f6c70))
* Remove `aws.dns` provider ([515bd63](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/515bd63b9b3f09c4a8ba8cbf0ccfc949278cab83))
* Remove old load balancer config ([72525af](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/72525afd9e977470d98a739463865bc4bb7b6a27))
* remove redundant variables ([ca6ac20](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ca6ac2050818116e1d2f54a6d0f7c694762a1c5e))
* remove references to the non-existent directories ([9f4acff](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9f4acff7e477136daa1b90ed0bb28fc5a40f8955))
* rename files to respective resource. ([2656f31](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/2656f31076da6bec1907ed3f672c882927d3da65))
* require environment variable to enable compressing backend responses ([b3ed468](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b3ed468610ee16c45abcbe8b282965916a986d4c))
* restore daily schedule for update_db ECS task ([1fa9047](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/1fa90474cbc131551480fd78f7f328f937a4798a))
* Reverted and fixed activity map for no errors if no value ([b574d96](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b574d9688fd0489a33b7eacea8025339a57fb30d))
* set html_snapshots configuration to `overwrite: true` ([1561b59](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/1561b590f8def66a3de081520e11be047aa550a4))
* set proper schema type for AA itemIds ([26ac947](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/26ac947e0957641359b3f6f526aebf319d07ffa1))
* set proper schema type for AA itemIds ([21d083f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/21d083f1a3bd39bb661e281830c34eaebfae24a7))
* skip time series collection in ensureIndexes method ([3564d8f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/3564d8f8fd2787e23dcdadf66c6fbf62cb9535ff))
* terraform fmt ([17f349f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/17f349feba7a48ea6b0a2d796cbc21f43923a1fb))
* type error ([fe0dbd1](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/fe0dbd11a39c858d8d03ec0c2ad43868229ab18f))
* typo ([829a9f9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/829a9f9d3527f02fb955e78912fcd294a7a40e70))
* Unsupported projection operator `$cond` in DocumentDB ([de0fe37](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/de0fe372513a2347cf2cf5d26c58dfee8e0f1312))
* Update docker_publish_staging workflow to properly configure AWS credentials ([67770ea](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/67770ea270e62119bce0732fa31c3b2524f04973))
* Update docker_publish_staging workflow to properly configure AWS credentials ([ec304ca](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ec304ca50b385dd4138c6e3290586bb0bf015a5a))
* update Dockerfile and context path for data import task ([9661df2](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9661df2c89507079f72331822ab2954afa978c95))
* update Dockerfile and context path for data import task ([8ae7134](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/8ae7134b1f5d0dcda41f888de150d72f8b74e895))
* update Dockerfile and context path for data import task ([a42ce49](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/a42ce499eadc3d4e10f6ac41f600ba9b1fa46639))
* Update domain to fix DNS configuration issues ([9d5be6c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9d5be6c76b02fa11bd50aad4c4834e00de1311fd))
* Update domain to fix DNS configuration issues ([b2c9b7c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b2c9b7cc97cd0a29f08205c3b475684b22ded42d))
* Update ECS Terraform config ([3cd5204](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/3cd5204d70fc53c4e5514313ea1b812e1d871e67))
* update GSC email and key secrets for staging workflows ([2f931c8](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/2f931c834d000dd7b92d4d8df1466cbf9945ae93))
* update mock outputs for S3 dependency in terragrunt configuration ([5b21f79](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5b21f795a84c883e02e7ab01a58594f1ea594294))
* update Node.js version to 24.11.0 in build and upload workflow ([c087f79](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c087f79617e75fcf77e3f8ec485c31ddce164443))
* Update outdated web terraform ([cb7c06d](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/cb7c06d00bb6f6ba56330e6e417533a6472733a7))
* Update remote storage update logic & remove sorting to prevent OOM errors ([5b99200](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5b99200ee3952b377aae7d906d1b6a28fdff28ab))
* use absolute paths for tracking file changes in mongo-parquet sync ([fcada37](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/fcada37d65a0d8a83a6a06fff2c35bd87ae8c871))
* Use aggregation in mongo-parquet to properly read from DocumentDB; Fix insert bug; Skip empty collections ([e01da1a](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/e01da1ac02aa374d961a39271a499b3b034623c3))
* use correct field names for `callsPer100Visits` and… ([99ea78d](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/99ea78de01e5ac49f6205570460ca0bf9ac0e88a))
* use correct field names for `callsPer100Visits`/`dyfNoPer1000Visits` in projects.service.ts ([b23b464](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b23b46470cd01132078a1dc3a75bb7c292045cf0))
* use CRA account ID ([9cf3c11](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/9cf3c115ac52c27f2eba15c7c9f4fb60d84d46ac))
* use latest date from individual parquet files in mongo-parquet sync ([76ea807](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/76ea80732d64275b9199b87e668dd2399fce92eb))
* use the `node` release type for release-please ([d7664cc](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d7664cce8d820b04bb6cc19bf2ec49e18be3abd5))
* wrong regex for pages home in effects ([02c4778](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/02c47788eeed45eb18d34c7b5c34774d7a70aeee))
* wrong regex for pages home in effects ([4ffa920](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/4ffa920d681c4854e5febf691144f083eed561bd))
* Wrong ternary logic in docker_publish_staging ([8c390b9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/8c390b93d4ccc42b3801f1efdfc3c7b9f777c172))
* Wrong ternary logic in docker_publish_staging ([88e6a4f](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/88e6a4fa5bb18ac9f8adc22c607cbc8145a910c3))
* wrong type ([ed094c2](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ed094c29f2ae8b0c44f9aae66250d9e75f82dc57))
* wrong type ([8862a1a](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/8862a1a2e2fe7d45537da69cc180c02f1837c667))
* wrong type ([95728ea](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/95728eaea5fbd52780e8d78d1f1746e1e81dd9f0))


### Performance Improvements

* Refactor mongo-parquet import to reduce memory usage by &gt;50% ([b2f6351](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b2f63512af94a75faad7dc4ee5f119d38ee414ed))


### Miscellaneous Chores

* Add basedpyright settings to vscode settings.json ([5a214d0](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5a214d02dd60663267e5408c71e05c8fcee9bb6c))
* add COMPRESS_RESPONSES environment variable to ECS ([6b7fc66](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6b7fc661aa7ed09362f519e7e58151f7b68d0143))
* bootstrap releases for path: . ([e9e5119](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/e9e5119a1e9992d2adda938723130e34de4cf9ea))
* bootstrap releases for path: . ([4e2bc85](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/4e2bc85efde3459f1ae82b828625da77503b7137))
* change to a bigger DocumentDB instance type ([13538ef](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/13538efdc2551c46e08ba933bc9d6db18f0b279c))
* change to a bigger DocumentDB instance type ([81c511e](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/81c511ecb984cdbeffef0f0d45e237833e4775fc))
* Merge main fork ([6b3fc26](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6b3fc263b63de4298988e990c5f7ee6326ec81e4))
* re-add release-please manifest ([f013968](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/f013968ae34462e0a0be27032d5a49978e9129fb))
* re-add release-please manifest ([5261f37](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/5261f37b557f12a970305b0a5df4e4ccead6ac33))
* re-update Node.js version to 24.11.0 in docker publish workflow ([2d254f8](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/2d254f810442b9c10a3fdf5ae123bb3feb2a08a2))
* release 4.0.0 ([6db1ddc](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6db1ddc7562f63dcde452d84764b081d86e85364))
* remove view recalculation in db-update-task ([6adcd68](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6adcd6824ad815982d1ef6dccb0d4f86fcc6602a))
* rename docker publish workflow to match CDS repo ([3cebdee](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/3cebdee5b0affd34f3f37c222118276218315f9c))
* Rename docker-publish action to docker_publish_staging ([1517e6c](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/1517e6ca558d37eefef9b7993eb14d9903d3940d))
* Revert DB instance change and disable scheduled updates ([65eb0a8](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/65eb0a8ec2022a1995ddb5d61051a4ae828cab8b))
* Revert DB instance change and disable scheduled updates ([b8787b9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b8787b9a923eb65223d1539f80387830de85effd))
* run terraform fmt ([3113064](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/3113064ec2e93e8efd3fb1fa41d16fa0eff71f79))
* update @types/node to version 24.9.2 ([66bfdfe](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/66bfdfee2dee3e215d9cc9cdea30bc8375e7266c))
* Update dependencies ([605f612](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/605f612c391eed952b0c9c2faca0df3871b0ed2d))
* Update devcontainer postCreate command & move to separate script ([e02b2c7](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/e02b2c79a46032e1250adbab2eab39a997c35687))
* update docker-publish workflow to match CDS repo ([0329823](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/0329823f88b595c2ee8a1dc000d558e6d1883ce6))
* Update mongo-parquet dependencies ([6efe991](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/6efe99112bb083a1485c4ac3d9ea8caf7e7a74ff))
* update node version for update-db-task dockerfile ([986e215](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/986e21596b308932023bdaa1ebe806c927753720))
* update node version for update-db-task dockerfile ([c1058ae](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c1058ae48c10328f05349db88b3d9d002c9354e6))
* update Node.js version to 24.11.0 in Docker publish workflow ([b4017fe](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b4017fe81fb67cc8b6a0910f4f88665ee23f97b9))
* update Node.js version to 24.11.0 in Docker publish workflow ([bc4e5d9](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/bc4e5d91aa7f488acd74815a296b8f6b6f2aeeab))
* update Node.js version to 24.11.0 in Docker publish workflow ([ae9bfc4](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ae9bfc496166482692f7970800b68bb0e45bda5b))
* update package.json scripts and dependencies ([12482a7](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/12482a7eba8f2cbfe62f6b65b19b4b3ad89e013c))
* Update package.json scripts, update bun.lock, update .gitignore ([da7eac5](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/da7eac54c931a4efe92882241a8ee080dac0704e))
* Update task translations ([19fdb79](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/19fdb79773de185890eee7c93e4b4a77ad84e63e))
* Update task translations ([d9ff6ec](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/d9ff6ecca4e58037cf0711a7b48c85b3a9e4e6c8))
* Upgrade Node.js version to 24.11.0 in Dockerfiles and CI workflows ([02c263b](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/02c263b26243f6a1892e484d7d0c68a8683e9322))


### Code Refactoring

* DocumentDB compatibility updates ([b5b0f84](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/b5b0f845966a883855c7d1e893f2a7c8883f873d))
* Fixes and compatibility changes related to AWS migration ([c71ad13](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/c71ad134ac0f283ec5fc1c81227747949a14ba91))
* restructure terragrunt directory to use single resource pattern ([8d2a8b4](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/8d2a8b4e857f56d751b43342dee4c8fe0ece0e81))
* Update storage clients to use a common interface instead of a wrapper class ([284df73](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/284df732ad23ff1e9e3859ff8de31140248f03b4))
* Use view for page details ([ff6c1cc](https://github.com/cds-snc/cra-arc-upd-tbpc/commit/ff6c1cc8d190a1e6c7cf7dbe6791532d482e1d5e))
