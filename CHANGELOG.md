# Changelog

## [2.14.3](https://github.com/SandrineCipolla/stockhub_back/compare/v2.14.2...v2.14.3) (2026-12-28)


### 🐛 Bug Fixes

* **authorization:** [#313](https://github.com/SandrineCipolla/stockhub_back/issues/313) réserver la suppression d'un stock au propriétaire ([#353](https://github.com/SandrineCipolla/stockhub_back/issues/353)) ([572b81f](https://github.com/SandrineCipolla/stockhub_back/commit/572b81fe58b3a10b6757a75c35d6d73142cd1a6b))
* **database:** [#343](https://github.com/SandrineCipolla/stockhub_back/issues/343) partager une seule instance Prisma ([#344](https://github.com/SandrineCipolla/stockhub_back/issues/344)) ([1b74812](https://github.com/SandrineCipolla/stockhub_back/commit/1b74812f078a72acc0f97a762599ac2599356f34))
* **docker:** [#318](https://github.com/SandrineCipolla/stockhub_back/issues/318) limiter les migrations Prisma à 120 secondes au démarrage ([#319](https://github.com/SandrineCipolla/stockhub_back/issues/319)) ([5602538](https://github.com/SandrineCipolla/stockhub_back/commit/5602538ed024ac75751bb102143419d1e5d3d3b3))


### 📚 Documentation

* **docs:** [#291](https://github.com/SandrineCipolla/stockhub_back/issues/291) retirer les identifiants du compte de test de la documentation ([#312](https://github.com/SandrineCipolla/stockhub_back/issues/312)) ([00140c2](https://github.com/SandrineCipolla/stockhub_back/commit/00140c2b8ef04c435fe9d5f3c40ec1977faf7a75))
* **docs:** [#303](https://github.com/SandrineCipolla/stockhub_back/issues/303) retirer les dates de mise à jour figées et ajouter la règle des valeurs qui changent ([#304](https://github.com/SandrineCipolla/stockhub_back/issues/304)) ([8f4b63c](https://github.com/SandrineCipolla/stockhub_back/commit/8f4b63c1de644b6be245d4f8fa75bc221c9bed2c))
* **docs:** [#310](https://github.com/SandrineCipolla/stockhub_back/issues/310) archiver le plan de migration du frontend V2, déjà exécuté ([#311](https://github.com/SandrineCipolla/stockhub_back/issues/311)) ([ac2d8fd](https://github.com/SandrineCipolla/stockhub_back/commit/ac2d8fdc737dd53ec53a4d27efafa110fac2642f))


### 🔧 Chores

* **ci:** [#324](https://github.com/SandrineCipolla/stockhub_back/issues/324) tolérer les failles sans correctif publié par des exceptions documentées ([#325](https://github.com/SandrineCipolla/stockhub_back/issues/325)) ([c9d86a1](https://github.com/SandrineCipolla/stockhub_back/commit/c9d86a1bfa65fa940a3c80ada8ed6af540735125))
* **deps:** [#322](https://github.com/SandrineCipolla/stockhub_back/issues/322) mettre a jour les dependances de securite ([#323](https://github.com/SandrineCipolla/stockhub_back/issues/323)) ([ee2c253](https://github.com/SandrineCipolla/stockhub_back/commit/ee2c2537d6ead4a695923bf979b91d05a04c6787))
* **deps:** [#345](https://github.com/SandrineCipolla/stockhub_back/issues/345) mettre à jour les dépendances vulnérables ([#346](https://github.com/SandrineCipolla/stockhub_back/issues/346)) ([648ba86](https://github.com/SandrineCipolla/stockhub_back/commit/648ba86e69544962a5c25cd648c91378fc6fc366))
* **deps:** [#351](https://github.com/SandrineCipolla/stockhub_back/issues/351) regrouper les mises à jour en attente ([#352](https://github.com/SandrineCipolla/stockhub_back/issues/352)) ([63fc3f2](https://github.com/SandrineCipolla/stockhub_back/commit/63fc3f20481cbbfc2b8b1a1fb10d3d87340c5f38))
* **docker:** [#316](https://github.com/SandrineCipolla/stockhub_back/issues/316) appliquer les migrations Prisma au démarrage du backend de test ([#317](https://github.com/SandrineCipolla/stockhub_back/issues/317)) ([c12836f](https://github.com/SandrineCipolla/stockhub_back/commit/c12836fed11d289c2523919e1cefdc57464d016a))

## [2.14.2](https://github.com/SandrineCipolla/stockhub_back/compare/v2.14.1...v2.14.2) (2026-09-27)


### 📚 Documentation

* ADR-021, réévaluation du provider d'authentification ([#288](https://github.com/SandrineCipolla/stockhub_back/issues/288)) ([f47dbff](https://github.com/SandrineCipolla/stockhub_back/commit/f47dbff149659853a716867dd8c0c132320de278))
* **agents:** [#301](https://github.com/SandrineCipolla/stockhub_back/issues/301) AGENTS.md avec le bloc commun des repos et environnements ([#302](https://github.com/SandrineCipolla/stockhub_back/issues/302)) ([ab90a94](https://github.com/SandrineCipolla/stockhub_back/commit/ab90a94109cd48a1cd8c4665b955b08034fdd70c))
* **contributing:** [#297](https://github.com/SandrineCipolla/stockhub_back/issues/297) reprendre les blocs communs aux trois repos ([#298](https://github.com/SandrineCipolla/stockhub_back/issues/298)) ([3fd0444](https://github.com/SandrineCipolla/stockhub_back/commit/3fd044455a17301afe3976b2e33befbea10dc76d))
* **docs:** [#293](https://github.com/SandrineCipolla/stockhub_back/issues/293) aligner la documentation sur les environnements réels et corriger les liens ([#294](https://github.com/SandrineCipolla/stockhub_back/issues/294)) ([30f0e1c](https://github.com/SandrineCipolla/stockhub_back/commit/30f0e1c0a380e61348a908426bd8afd647b34991))
* numéro de ticket devant dans le titre de PR ([#290](https://github.com/SandrineCipolla/stockhub_back/issues/290)) ([6e65753](https://github.com/SandrineCipolla/stockhub_back/commit/6e657536783573979bd84f987eaf65077513ab27))


### 🔧 Chores

* **skills:** [#299](https://github.com/SandrineCipolla/stockhub_back/issues/299) reprendre les skills communs create-issue, create-bug et create-pr ([#300](https://github.com/SandrineCipolla/stockhub_back/issues/300)) ([12ff395](https://github.com/SandrineCipolla/stockhub_back/commit/12ff395cb04e6b667b3615e051090c6a73b9de44))


### 👷 CI/CD

* **docs:** [#295](https://github.com/SandrineCipolla/stockhub_back/issues/295) vérifier les liens et le guide de rédaction à chaque pull request ([#296](https://github.com/SandrineCipolla/stockhub_back/issues/296)) ([d49f3b1](https://github.com/SandrineCipolla/stockhub_back/commit/d49f3b153e1e07749110972c99a645c0386039c7))

## [2.14.1](https://github.com/SandrineCipolla/stockhub_back/compare/v2.14.0...v2.14.1) (2026-09-23)


### 📚 Documentation

* **adr:** appliquer la documentation vivante aux ADR ([#276](https://github.com/SandrineCipolla/stockhub_back/issues/276)) ([0635e4b](https://github.com/SandrineCipolla/stockhub_back/commit/0635e4b7f661a3b8d0f7305f7527919e86529e95))
* **contributing:** ajouter les regles de redaction des revues de PR ([e41fab1](https://github.com/SandrineCipolla/stockhub_back/commit/e41fab12df923bf17568fc37786a602718ee66b2))
* corriger les liens caches, indexer les orphelins, preciser CONTRIBUTING ([e17973a](https://github.com/SandrineCipolla/stockhub_back/commit/e17973a8e275d6c8e331a03b759605f296ad32e4))
* corriger SECURITY.md ([#287](https://github.com/SandrineCipolla/stockhub_back/issues/287)) ([a193695](https://github.com/SandrineCipolla/stockhub_back/commit/a1936951bc3e1f206b6f43290a1bc3b641b07db6))
* documenter le lot de sécurité de septembre et créer docs/memoire ([#274](https://github.com/SandrineCipolla/stockhub_back/issues/274)) ([4a51f30](https://github.com/SandrineCipolla/stockhub_back/commit/4a51f30a70472b7b2849343ca04426b4e497d1a4))
* harmoniser le nommage et ajouter INDEX.md dans chaque sous-dossier (closes [#284](https://github.com/SandrineCipolla/stockhub_back/issues/284)) ([#285](https://github.com/SandrineCipolla/stockhub_back/issues/285)) ([6df5e36](https://github.com/SandrineCipolla/stockhub_back/commit/6df5e36b0bff0ba7846df334193af9f4b618ccd9))
* nettoyer les fichiers markdown de la racine (closes [#278](https://github.com/SandrineCipolla/stockhub_back/issues/278)) ([#280](https://github.com/SandrineCipolla/stockhub_back/issues/280)) ([d269325](https://github.com/SandrineCipolla/stockhub_back/commit/d269325be8a90607051b29ec275ffb64b1ff6af9))
* réorganiser la structure interne du dossier docs (closes [#282](https://github.com/SandrineCipolla/stockhub_back/issues/282)) ([#283](https://github.com/SandrineCipolla/stockhub_back/issues/283)) ([83d350e](https://github.com/SandrineCipolla/stockhub_back/commit/83d350e9b1ba696f6e7bedb713419450edc1135f))


### 🔧 Chores

* ranger le dossier .claude et archiver les prompts dans docs/ ([#277](https://github.com/SandrineCipolla/stockhub_back/issues/277)) ([54c6937](https://github.com/SandrineCipolla/stockhub_back/commit/54c69373999dd96bbce09bbcda25ed58361a2107))

## [2.14.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.13.0...v2.14.0) (2026-09-16)

### ✨ Features

- **items:** add free-text note field to items ([#246](https://github.com/SandrineCipolla/stockhub_back/issues/246)) ([33d9258](https://github.com/SandrineCipolla/stockhub_back/commit/33d9258e2996b4664dd27716a1d0c4a8bc18335d))

### 🐛 Bug Fixes

- **deps:** override deepmerge-ts pour débloquer le Security Audit ([#273](https://github.com/SandrineCipolla/stockhub_back/issues/273)) ([e3a6b1e](https://github.com/SandrineCipolla/stockhub_back/commit/e3a6b1e66871086b085f8aeda1d7c08bb5a54b73))
- **deps:** resolve 5 HIGH OpenTelemetry vulnerabilities — closes [#247](https://github.com/SandrineCipolla/stockhub_back/issues/247) ([#249](https://github.com/SandrineCipolla/stockhub_back/issues/249)) ([6f7a355](https://github.com/SandrineCipolla/stockhub_back/commit/6f7a3551700644002863e477a4d078964da09bb4))
- **deps:** résoudre 25 vulnérabilités npm en un seul lot ([#272](https://github.com/SandrineCipolla/stockhub_back/issues/272)) ([7d5a75f](https://github.com/SandrineCipolla/stockhub_back/commit/7d5a75f38e64b4160615f14be1df079355cb2f0e))

### 📚 Documentation

- **adr:** ADR-019, ADR-021 et application de l'atelier choix techniques ([#267](https://github.com/SandrineCipolla/stockhub_back/issues/267)) ([e330732](https://github.com/SandrineCipolla/stockhub_back/commit/e330732063af0061160f93a2c94dfe6bbc7a68ce))
- documenter l'incident de migrations Prisma jamais appliquées en prod ([#253](https://github.com/SandrineCipolla/stockhub_back/issues/253)) ([fb7863c](https://github.com/SandrineCipolla/stockhub_back/commit/fb7863cdd36d7283ec3dfe3105b2965bd7d9b2a1))
- mettre à jour ETAT_DU_PROJET.md (session [#158](https://github.com/SandrineCipolla/stockhub_back/issues/158)) ([5b96216](https://github.com/SandrineCipolla/stockhub_back/commit/5b962166b3fed5f056abfbbe9423af4ccd629d27))
- mettre à jour ETAT_DU_PROJET.md après [#247](https://github.com/SandrineCipolla/stockhub_back/issues/247) et [#250](https://github.com/SandrineCipolla/stockhub_back/issues/250) ([#252](https://github.com/SandrineCipolla/stockhub_back/issues/252)) ([92073ef](https://github.com/SandrineCipolla/stockhub_back/commit/92073ef52f3c42f47b52bfba384e545956b496c8))
- nettoyer et harmoniser la documentation ([#271](https://github.com/SandrineCipolla/stockhub_back/issues/271)) ([706524e](https://github.com/SandrineCipolla/stockhub_back/commit/706524e1ac41427cf9a933b47d032017ea66b0ec))
- référencer [#247](https://github.com/SandrineCipolla/stockhub_back/issues/247) dans ETAT_DU_PROJET.md ([#248](https://github.com/SandrineCipolla/stockhub_back/issues/248)) ([08f6c87](https://github.com/SandrineCipolla/stockhub_back/commit/08f6c877ba4b88b63a18f68d5b70f454d018a7a2))
- **testing:** add TestContainers integration testing guide — closes [#250](https://github.com/SandrineCipolla/stockhub_back/issues/250) ([#251](https://github.com/SandrineCipolla/stockhub_back/issues/251)) ([68d8dbe](https://github.com/SandrineCipolla/stockhub_back/commit/68d8dbe013acefd81f2e33b5f4d5036919124e72))

### 💄 Styles

- **changelog:** fix Prettier formatting ([25ce055](https://github.com/SandrineCipolla/stockhub_back/commit/25ce05527b3bfd62cf308fcfbb846ab62c10477b))

### 🔧 Chores

- add proprietary license ([8b7ae28](https://github.com/SandrineCipolla/stockhub_back/commit/8b7ae28f7bb1630111e30032f41d895d15c351e4))

## [2.13.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.12.0...v2.13.0) (2026-07-21)

### ✨ Features

- **stock:** replace category enum with free-text field ([847d01a](https://github.com/SandrineCipolla/stockhub_back/commit/847d01acb65342e4138094331a6e99834dc1d5a3))
- **stock:** replace category enum with free-text field ([#169](https://github.com/SandrineCipolla/stockhub_back/issues/169)) ([de75b51](https://github.com/SandrineCipolla/stockhub_back/commit/de75b51a09ddaa92a62ec17ceb3344d286f9f05e))

### 🐛 Bug Fixes

- **auth:** log passport rejection reason on 401 and document JWKS cache workaround ([180af43](https://github.com/SandrineCipolla/stockhub_back/commit/180af437e3ae4e398f542084415d5ffc793bdf0e))
- **deps:** resolve npm audit vulnerabilities (41 → 19) ([b434c34](https://github.com/SandrineCipolla/stockhub_back/commit/b434c340e683d238298122f15b334cdbf69708b0))
- **deps:** resolve npm audit vulnerabilities via npm audit fix ([0ed87b6](https://github.com/SandrineCipolla/stockhub_back/commit/0ed87b69d9a353c5e52887bebe1a15dcd4ba603b))

### 📚 Documentation

- mettre à jour ETAT_DU_PROJET.md (session [#169](https://github.com/SandrineCipolla/stockhub_back/issues/169)) ([57cb880](https://github.com/SandrineCipolla/stockhub_back/commit/57cb88046c27d08ada922e9cec63cd278f57e83d))
- mettre à jour ETAT_DU_PROJET.md après [#169](https://github.com/SandrineCipolla/stockhub_back/issues/169) et fix npm audit ([23d63ae](https://github.com/SandrineCipolla/stockhub_back/commit/23d63ae3fca4bf27aba822a897421720b0183ddc))

### 💄 Styles

- **changelog:** fix Prettier formatting ([282c786](https://github.com/SandrineCipolla/stockhub_back/commit/282c786b5469d01de8d063740143393d759635a7))

### 🔧 Chores

- **deps:** bump undici from 7.24.6 to 7.28.0 ([8c78106](https://github.com/SandrineCipolla/stockhub_back/commit/8c78106df8ebe0a8cdebcf17b0441204193353df))
- **deps:** bump undici from 7.24.6 to 7.28.0 ([ba0c249](https://github.com/SandrineCipolla/stockhub_back/commit/ba0c2491537fa29c5daa13d01b821a14f32f3625))

## [2.12.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.11.0...v2.12.0) (2026-06-16)

### ✨ Features

- **items:** add GET /stocks/:stockId/items/:itemId — closes [#191](https://github.com/SandrineCipolla/stockhub_back/issues/191) ([#233](https://github.com/SandrineCipolla/stockhub_back/issues/233)) ([9dc65f0](https://github.com/SandrineCipolla/stockhub_back/commit/9dc65f0bc2a8adeed4c830ab2ffb63f0e1e60c72))

### 🐛 Bug Fixes

- **deps:** update @babel/core, form-data to fix high vulnerabilities, add knip as explicit dep ([#234](https://github.com/SandrineCipolla/stockhub_back/issues/234)) ([31a6a87](https://github.com/SandrineCipolla/stockhub_back/commit/31a6a878a0c8f2bdfc4df29c8445b9b9f1ffee92))
- **deps:** update vulnerable dependencies via npm audit fix — closes [#230](https://github.com/SandrineCipolla/stockhub_back/issues/230) ([#231](https://github.com/SandrineCipolla/stockhub_back/issues/231)) ([91b6f87](https://github.com/SandrineCipolla/stockhub_back/commit/91b6f87c7c97d2a353d399ea620584295e70f12b))

### 📚 Documentation

- update session notes for june 16 (security fixes and Dependabot) ([e1f5a54](https://github.com/SandrineCipolla/stockhub_back/commit/e1f5a54fc69bd862a98ee998e412bb053582f28c))
- update test count to 298 and add session notes for june 15 ([4c53233](https://github.com/SandrineCipolla/stockhub_back/commit/4c53233191213388f9f84137cc52693c8844ffa9))
- update test count to 304 and modify project status notes for June 16 ([b8c8d1a](https://github.com/SandrineCipolla/stockhub_back/commit/b8c8d1a6b82416124a7098e0fad4e67d5094951b))

### 🔧 Chores

- **deps:** bump js-yaml from 4.1.1 to 4.2.0 ([#236](https://github.com/SandrineCipolla/stockhub_back/issues/236)) ([9f5e3b4](https://github.com/SandrineCipolla/stockhub_back/commit/9f5e3b4e58a3299a5de2f7f2dca1857c464d0289))

## [2.11.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.10.1...v2.11.0) (2026-04-14)

### ✨ Features

- **prediction:** return 400 when itemId is not a valid number — closes [#195](https://github.com/SandrineCipolla/stockhub_back/issues/195) ([#220](https://github.com/SandrineCipolla/stockhub_back/issues/220)) ([dd4d2d9](https://github.com/SandrineCipolla/stockhub_back/commit/dd4d2d93963f1edc22439f47c9e18a0425137dda))
- **prediction:** return 404 when history is insufficient — closes [#196](https://github.com/SandrineCipolla/stockhub_back/issues/196) ([#221](https://github.com/SandrineCipolla/stockhub_back/issues/221)) ([ce2fe53](https://github.com/SandrineCipolla/stockhub_back/commit/ce2fe53a09db9695be4f1df1b9eb2ba59da7a50d))

### 🐛 Bug Fixes

- **ci:** queue concurrent deploys and upgrade to webapps-deploy@v3 — closes [#222](https://github.com/SandrineCipolla/stockhub_back/issues/222) ([#223](https://github.com/SandrineCipolla/stockhub_back/issues/223)) ([47f72b6](https://github.com/SandrineCipolla/stockhub_back/commit/47f72b66c3f37866c153bd4f9322fc77e6f4ff34))

### ⚡ Performance Improvements

- **ci:** move e2e tests to manual trigger and weekly schedule — closes [#211](https://github.com/SandrineCipolla/stockhub_back/issues/211) ([#213](https://github.com/SandrineCipolla/stockhub_back/issues/213)) ([347434f](https://github.com/SandrineCipolla/stockhub_back/commit/347434f1c343b689cbee058b141219cdd8de7139))

### 🧪 Tests

- **controllers:** add unit tests for contribution and collaborator — closes [#204](https://github.com/SandrineCipolla/stockhub_back/issues/204) ([#206](https://github.com/SandrineCipolla/stockhub_back/issues/206)) ([58dd1dc](https://github.com/SandrineCipolla/stockhub_back/commit/58dd1dc05948ed99a0f1d211a0e2360a7b7918ff))

### 🔧 Chores

- **ci:** add coverageThreshold to jest.ci.config — closes [#208](https://github.com/SandrineCipolla/stockhub_back/issues/208) ([#210](https://github.com/SandrineCipolla/stockhub_back/issues/210)) ([990e40f](https://github.com/SandrineCipolla/stockhub_back/commit/990e40ff69d3d608d93864531cdb5ea39889b596))
- **ci:** switch security audit to --audit-level=high — closes [#215](https://github.com/SandrineCipolla/stockhub_back/issues/215) ([#216](https://github.com/SandrineCipolla/stockhub_back/issues/216)) ([4c0f81c](https://github.com/SandrineCipolla/stockhub_back/commit/4c0f81c299cdd4184595ced4317db2aca043d94f))
- **infra:** update render.yaml nodeVersion to 22 — closes [#217](https://github.com/SandrineCipolla/stockhub_back/issues/217) ([#218](https://github.com/SandrineCipolla/stockhub_back/issues/218)) ([d149b3c](https://github.com/SandrineCipolla/stockhub_back/commit/d149b3cd5ebd655f9e67d870fc79339d8ecaa7ca))
- **readme:** replace static version badge with dynamic package-json badge ([#226](https://github.com/SandrineCipolla/stockhub_back/issues/226)) ([8d83b99](https://github.com/SandrineCipolla/stockhub_back/commit/8d83b993c26f6f22bc1568861e5032d48de3e207))

## [2.10.1](https://github.com/SandrineCipolla/stockhub_back/compare/v2.10.0...v2.10.1) (2026-04-14)

### 🐛 Bug Fixes

- **coverage:** restrict collectCoverageFrom to domain and controllers — refs [#199](https://github.com/SandrineCipolla/stockhub_back/issues/199) ([#203](https://github.com/SandrineCipolla/stockhub_back/issues/203)) ([e356325](https://github.com/SandrineCipolla/stockhub_back/commit/e3563254d37cef2f32949afdc69f87864377f02a))
- **prediction:** remove unused AuthenticatedRequest from StockPredictionController ([bc64b66](https://github.com/SandrineCipolla/stockhub_back/commit/bc64b6607f028242622a8cad26475b40093bbac0))

### ♻️ Code Refactoring

- **arch:** align src/ with DDD/CQRS layers — closes [#194](https://github.com/SandrineCipolla/stockhub_back/issues/194) ([#197](https://github.com/SandrineCipolla/stockhub_back/issues/197)) ([bc64b66](https://github.com/SandrineCipolla/stockhub_back/commit/bc64b6607f028242622a8cad26475b40093bbac0))
- **domain:** rename manipulation folders — closes [#189](https://github.com/SandrineCipolla/stockhub_back/issues/189) ([#190](https://github.com/SandrineCipolla/stockhub_back/issues/190)) ([017ee49](https://github.com/SandrineCipolla/stockhub_back/commit/017ee49474bc2bd95904dc3df497ae21fc744ba7))
- **tests:** remove redundant getValue happy-path tests on VOs — closes [#187](https://github.com/SandrineCipolla/stockhub_back/issues/187) ([#188](https://github.com/SandrineCipolla/stockhub_back/issues/188)) ([9c6bddf](https://github.com/SandrineCipolla/stockhub_back/commit/9c6bddf69a5443f1e9f8150d965721f620de975e))

### 📚 Documentation

- **adr:** add ADR-016 REST, ADR-017 Express, ADR-018 GitHub Flow — closes [#181](https://github.com/SandrineCipolla/stockhub_back/issues/181) [#182](https://github.com/SandrineCipolla/stockhub_back/issues/182) [#183](https://github.com/SandrineCipolla/stockhub_back/issues/183) ([#184](https://github.com/SandrineCipolla/stockhub_back/issues/184)) ([4c12ebe](https://github.com/SandrineCipolla/stockhub_back/commit/4c12ebe68bb035a415a20d035f8bfb879a505e47))
- **adr:** clarify V1 context and add versioning best practices in ADR-005 ([#186](https://github.com/SandrineCipolla/stockhub_back/issues/186)) ([92873be](https://github.com/SandrineCipolla/stockhub_back/commit/92873be03867e2ab74fda1103c8fd586e339df68))
- **readme:** update architecture diagram to reflect [#194](https://github.com/SandrineCipolla/stockhub_back/issues/194) changes ([#202](https://github.com/SandrineCipolla/stockhub_back/issues/202)) ([1b91348](https://github.com/SandrineCipolla/stockhub_back/commit/1b91348424b4d4d39acef3ddf4107874f3607fa1))
- **readme:** update README — closes [#198](https://github.com/SandrineCipolla/stockhub_back/issues/198) ([#200](https://github.com/SandrineCipolla/stockhub_back/issues/200)) ([89c3173](https://github.com/SandrineCipolla/stockhub_back/commit/89c3173e5055a12d42c882fcc64093bc3d8edf25))

### 🔧 Chores

- **ci:** integrate Codecov for dynamic coverage badge — closes [#199](https://github.com/SandrineCipolla/stockhub_back/issues/199) ([#201](https://github.com/SandrineCipolla/stockhub_back/issues/201)) ([b645c13](https://github.com/SandrineCipolla/stockhub_back/commit/b645c133f933220bf97850c2c3beb1977622470e))
- remove V1 code and migrate UserService to Prisma — closes [#192](https://github.com/SandrineCipolla/stockhub_back/issues/192) ([#193](https://github.com/SandrineCipolla/stockhub_back/issues/193)) ([c22d07e](https://github.com/SandrineCipolla/stockhub_back/commit/c22d07e4550f532c0d25ee999f8018ff1c86cdb4))

## [2.10.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.9.0...v2.10.0) (2026-04-05)

### ✨ Features

- **contributions:** add GET /contributions/pending-count endpoint — closes [#155](https://github.com/SandrineCipolla/stockhub_back/issues/155) ([#178](https://github.com/SandrineCipolla/stockhub_back/issues/178)) ([8825902](https://github.com/SandrineCipolla/stockhub_back/commit/8825902776ef2bc24ac556c963b95af19e6365ef))
- **items:** expose updatedAt on stock items — closes [#157](https://github.com/SandrineCipolla/stockhub_back/issues/157) ([#180](https://github.com/SandrineCipolla/stockhub_back/issues/180)) ([55b4cb7](https://github.com/SandrineCipolla/stockhub_back/commit/55b4cb7d71be9b59034bb8490796f3531d9ff86e))

## [2.9.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.8.1...v2.9.0) (2026-04-05)

### ✨ Features

- **authorization:** add collaborator management endpoints — closes [#172](https://github.com/SandrineCipolla/stockhub_back/issues/172) ([#173](https://github.com/SandrineCipolla/stockhub_back/issues/173)) ([cd928b4](https://github.com/SandrineCipolla/stockhub_back/commit/cd928b4ce0689cbbf957a912b755f112d739cee3))
- **contributions:** VIEWER_CONTRIBUTOR contribution workflow — closes [#63](https://github.com/SandrineCipolla/stockhub_back/issues/63) ([#171](https://github.com/SandrineCipolla/stockhub_back/issues/171)) ([cb1aa5c](https://github.com/SandrineCipolla/stockhub_back/commit/cb1aa5c9212ad4d03bf5e8347848695c99823ca1))
- **stocks:** include collaborated stocks in GET /stocks with viewerRole — closes [#175](https://github.com/SandrineCipolla/stockhub_back/issues/175) ([#176](https://github.com/SandrineCipolla/stockhub_back/issues/176)) ([9cdd38f](https://github.com/SandrineCipolla/stockhub_back/commit/9cdd38fe9448e7ed890af31e5d03d1942dea26f6))

### 🐛 Bug Fixes

- **visualization:** allow collaborators to access shared stock details — closes [#154](https://github.com/SandrineCipolla/stockhub_back/issues/154) ([#177](https://github.com/SandrineCipolla/stockhub_back/issues/177)) ([8a068e1](https://github.com/SandrineCipolla/stockhub_back/commit/8a068e16c7b74baba012c9aa63cd5c4e7b15a272))

## [2.8.1](https://github.com/SandrineCipolla/stockhub_back/compare/v2.8.0...v2.8.1) (2026-04-01)

### 🐛 Bug Fixes

- **deps:** upgrade prisma to 6.19.3 and copy-webpack-plugin to 14.0.0 — closes [#83](https://github.com/SandrineCipolla/stockhub_back/issues/83) ([#164](https://github.com/SandrineCipolla/stockhub_back/issues/164)) ([e870bd5](https://github.com/SandrineCipolla/stockhub_back/commit/e870bd57e888d4e3abbe42a66cc033b61a967898))

### 📚 Documentation

- **adr:** add business context to ADRs and complete schema documentation — closes [#160](https://github.com/SandrineCipolla/stockhub_back/issues/160) [#161](https://github.com/SandrineCipolla/stockhub_back/issues/161) [#162](https://github.com/SandrineCipolla/stockhub_back/issues/162) ([#167](https://github.com/SandrineCipolla/stockhub_back/issues/167)) ([6906cee](https://github.com/SandrineCipolla/stockhub_back/commit/6906cee062f664bb8c960512616dd5d545b8fe43))

### 🧪 Tests

- **e2e:** add status field assertions and status lifecycle scenario — closes [#43](https://github.com/SandrineCipolla/stockhub_back/issues/43) ([#166](https://github.com/SandrineCipolla/stockhub_back/issues/166)) ([da25beb](https://github.com/SandrineCipolla/stockhub_back/commit/da25beb1c5794a8a13d9a257eff411899155faaa))

### 🔧 Chores

- **ci:** add npm outdated check to CI pipeline — closes [#163](https://github.com/SandrineCipolla/stockhub_back/issues/163) ([#168](https://github.com/SandrineCipolla/stockhub_back/issues/168)) ([0674607](https://github.com/SandrineCipolla/stockhub_back/commit/0674607cdb555765bd8b220461bec52a1610c195))

## [2.8.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.7.0...v2.8.0) (2026-03-31)

### ✨ Features

- **stocks:** add aggregated status to GET /stocks response — closes [#142](https://github.com/SandrineCipolla/stockhub_back/issues/142) ([#143](https://github.com/SandrineCipolla/stockhub_back/issues/143)) ([0782acb](https://github.com/SandrineCipolla/stockhub_back/commit/0782acb9c84553443711acc3548fb3b3c9d8f9f8))

### 🐛 Bug Fixes

- **ai:** update default model to mistral-small-3.1-24b-instruct and add labels convention ([98b1b9c](https://github.com/SandrineCipolla/stockhub_back/commit/98b1b9cb890113693ee230ccf290d96581cefb35))
- **ia:** switch prompt to French and update Postman collection ([#139](https://github.com/SandrineCipolla/stockhub_back/issues/139)) ([03eade8](https://github.com/SandrineCipolla/stockhub_back/commit/03eade8700f8862e3354300ac8e793e7011cc957))
- **suggestions:** compute predictions for all items before LLM cache — closes [#141](https://github.com/SandrineCipolla/stockhub_back/issues/141) ([#144](https://github.com/SandrineCipolla/stockhub_back/issues/144)) ([1517fad](https://github.com/SandrineCipolla/stockhub_back/commit/1517fad19258f4fb8fb996f9569016962f6cc2be))
- **suggestions:** use item label in AI suggestion descriptions — closes [#145](https://github.com/SandrineCipolla/stockhub_back/issues/145) ([#146](https://github.com/SandrineCipolla/stockhub_back/issues/146)) ([62f5201](https://github.com/SandrineCipolla/stockhub_back/commit/62f52014f756c0ed2bb4d4fc0095ae45272511a0))

### 📚 Documentation

- update README, CLAUDE.md and openapi.yaml for v2.7.1 features ([bc3a911](https://github.com/SandrineCipolla/stockhub_back/commit/bc3a9114c831b242527c2e735fbddfa62268a7fd))

## [2.7.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.6.0...v2.7.0) (2026-03-27)

### ✨ Features

- **ia:** add AIService with OpenRouter/Mistral and 24h DB cache — closes [#124](https://github.com/SandrineCipolla/stockhub_back/issues/124) ([#137](https://github.com/SandrineCipolla/stockhub_back/issues/137)) ([8469dc9](https://github.com/SandrineCipolla/stockhub_back/commit/8469dc95f21897869a4eb0cffbfa205705ad237f))
- **ia:** add ItemHistory, StockPredictionService and 90-day seed — closes [#123](https://github.com/SandrineCipolla/stockhub_back/issues/123) ([#134](https://github.com/SandrineCipolla/stockhub_back/issues/134)) ([a5aed8f](https://github.com/SandrineCipolla/stockhub_back/commit/a5aed8faeae25a50ec78c4b059bd29219538eea1))

### 📚 Documentation

- post-release v2.6.0 — update README and ADR index ([#130](https://github.com/SandrineCipolla/stockhub_back/issues/130)) ([c7067a2](https://github.com/SandrineCipolla/stockhub_back/commit/c7067a22dee02da762b3364dbc3dc31aaac085f2))

## [2.6.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.5.2...v2.6.0) (2026-03-25)

### ✨ Features

- **items:** add UpdateItem command and handler ([#119](https://github.com/SandrineCipolla/stockhub_back/issues/119)) ([4f28305](https://github.com/SandrineCipolla/stockhub_back/commit/4f28305c21a55645992f85c71bf81efcef964f4d))
- **stocks:** align API response shape with frontend — closes [#75](https://github.com/SandrineCipolla/stockhub_back/issues/75) [#93](https://github.com/SandrineCipolla/stockhub_back/issues/93) ([#116](https://github.com/SandrineCipolla/stockhub_back/issues/116)) ([d000222](https://github.com/SandrineCipolla/stockhub_back/commit/d00022227e4e5e8cea17f2790ca9f6873df26fc9))

### 🐛 Bug Fixes

- **logger:** log exceptions in local dev and expose error details — closes [#127](https://github.com/SandrineCipolla/stockhub_back/issues/127) ([#128](https://github.com/SandrineCipolla/stockhub_back/issues/128)) ([4ac2685](https://github.com/SandrineCipolla/stockhub_back/commit/4ac2685f8486817db8ec13739a7509f6c0c8cd26))

### 📚 Documentation

- **adr:** add ADR-013 LLM provider decision with two-phase spike results — closes [#122](https://github.com/SandrineCipolla/stockhub_back/issues/122) ([#129](https://github.com/SandrineCipolla/stockhub_back/issues/129)) ([1d24050](https://github.com/SandrineCipolla/stockhub_back/commit/1d240504af273e56f320b13636d75c6f515c78c1))
- **claude:** add ticket workflow, branch naming convention and wiki update guide ([7f0c36d](https://github.com/SandrineCipolla/stockhub_back/commit/7f0c36db63bc4fd20cc731d6c0598a36cb95149d))
- **openapi:** update PATCH items to reflect full UpdateItem command ([#121](https://github.com/SandrineCipolla/stockhub_back/issues/121)) ([f3169bf](https://github.com/SandrineCipolla/stockhub_back/commit/f3169bfad8ecd505cb0793b8209e399f563542eb))

### 🔧 Chores

- move Claude working files to .claude/ and add to gitignore ([#120](https://github.com/SandrineCipolla/stockhub_back/issues/120)) ([509b135](https://github.com/SandrineCipolla/stockhub_back/commit/509b135f63af25aa710e1f8d738b51c228fc1510))

## [2.5.2](https://github.com/SandrineCipolla/stockhub_back/compare/v2.5.1...v2.5.2) (2026-03-16)

### 🐛 Bug Fixes

- **docs:** update openapi version to 2.5.1 and add RGPD link in README ([b30dae5](https://github.com/SandrineCipolla/stockhub_back/commit/b30dae585b6e26bf85fce1ed1ead2af7d178c6f5))

### 🧪 Tests

- **api:** add full V2 API integration coverage for stocks and items ([#115](https://github.com/SandrineCipolla/stockhub_back/issues/115)) ([a931163](https://github.com/SandrineCipolla/stockhub_back/commit/a93116341203bbe1cedfd74247532829812373ba))

### 💄 Styles

- format CHANGELOG and VERIFICATION_RESULTS with prettier ([fed4a33](https://github.com/SandrineCipolla/stockhub_back/commit/fed4a335dd12fa6a510d88a4cd270b9dd5e19a61))

## [2.5.1](https://github.com/SandrineCipolla/stockhub_back/compare/v2.5.0...v2.5.1) (2026-03-10)

### 🐛 Bug Fixes

- **auth:** accept both PKCE and ROPC audiences when ROPC policy is enabled ([#95](https://github.com/SandrineCipolla/stockhub_back/issues/95)) ([da2338d](https://github.com/SandrineCipolla/stockhub_back/commit/da2338dbb8a4b36bff503e615c4584d26db983bc))
- **security:** add authorizeStockWrite on PATCH and DELETE stock routes (OWASP A01) ([#106](https://github.com/SandrineCipolla/stockhub_back/issues/106)) ([a59de05](https://github.com/SandrineCipolla/stockhub_back/commit/a59de05c77db5104342d0521ea20e64a7ff274da))
- **tests:** add coverageThreshold 80% to jest.ci.config.js and update README ([#107](https://github.com/SandrineCipolla/stockhub_back/issues/107)) ([9f3e77e](https://github.com/SandrineCipolla/stockhub_back/commit/9f3e77ed22ed11c272445ec5772f98c5ef87a4bd)), closes [#99](https://github.com/SandrineCipolla/stockhub_back/issues/99)

### ♻️ Code Refactoring

- **domain:** extract StockCategory enum to domain layer ([#111](https://github.com/SandrineCipolla/stockhub_back/issues/111)) ([0e6bc20](https://github.com/SandrineCipolla/stockhub_back/commit/0e6bc20740add84a0014be81e954cac4244b7521)), closes [#103](https://github.com/SandrineCipolla/stockhub_back/issues/103)

### 📚 Documentation

- add .env.example for local development setup ([#108](https://github.com/SandrineCipolla/stockhub_back/issues/108)) ([17ef5f5](https://github.com/SandrineCipolla/stockhub_back/commit/17ef5f517f49b61666c37886054e0d369a521d54)), closes [#100](https://github.com/SandrineCipolla/stockhub_back/issues/100)
- add RGPD data protection policy document ([#110](https://github.com/SandrineCipolla/stockhub_back/issues/110)) ([2913a81](https://github.com/SandrineCipolla/stockhub_back/commit/2913a813357a63ae88f5c62e587578b83b83f4dd)), closes [#102](https://github.com/SandrineCipolla/stockhub_back/issues/102)
- add staging/Render troubleshooting guide ([#97](https://github.com/SandrineCipolla/stockhub_back/issues/97)) ([082d645](https://github.com/SandrineCipolla/stockhub_back/commit/082d64504f36b034402e3594544cb473db70056a))
- **adr:** add ADR-011 (Render+Aiven staging) and ADR-012 (Node.js 22) ([#112](https://github.com/SandrineCipolla/stockhub_back/issues/112)) ([40ec503](https://github.com/SandrineCipolla/stockhub_back/commit/40ec5032e8037dcaa95106628cb5e289b68224ca)), closes [#104](https://github.com/SandrineCipolla/stockhub_back/issues/104)
- **openapi:** add 3 missing endpoints to OpenAPI spec ([#109](https://github.com/SandrineCipolla/stockhub_back/issues/109)) ([07d4ebb](https://github.com/SandrineCipolla/stockhub_back/commit/07d4ebbc23e1ad44e9e26aeb2b06baea927a2c4d)), closes [#101](https://github.com/SandrineCipolla/stockhub_back/issues/101)

### 🔧 Chores

- **ci:** upgrade to Node 22 in Dockerfile, CI workflow and add .nvmrc ([#105](https://github.com/SandrineCipolla/stockhub_back/issues/105)) ([efa49cf](https://github.com/SandrineCipolla/stockhub_back/commit/efa49cfd995526db73239265f63323e72c8c4ce2))

## [2.5.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.4.0...v2.5.0) (2026-03-03)

### ✨ Features

- add SSL configuration to database connection options ([2a69ff6](https://github.com/SandrineCipolla/stockhub_back/commit/2a69ff6bfbf4f32e2d977c6e55dae254cba56f29))
- **api:** implement DELETE /api/v2/stocks/:stockId/items/:itemId ([#92](https://github.com/SandrineCipolla/stockhub_back/issues/92)) ([5e23402](https://github.com/SandrineCipolla/stockhub_back/commit/5e23402b10912422f915ff2cd4161f9466ef3fb8)), closes [#90](https://github.com/SandrineCipolla/stockhub_back/issues/90)
- **ci:** add staging environment with Docker, seed, Render and E2E pipeline ([#89](https://github.com/SandrineCipolla/stockhub_back/issues/89)) ([515bae7](https://github.com/SandrineCipolla/stockhub_back/commit/515bae73a34f8143c573907654d2b35c69525852))
- **db:** lowercase schema + cascade items [#86](https://github.com/SandrineCipolla/stockhub_back/issues/86) [#78](https://github.com/SandrineCipolla/stockhub_back/issues/78) ([71e68ec](https://github.com/SandrineCipolla/stockhub_back/commit/71e68ecae3f01b84c9bf7f5d1e1efba25f3ef104))

### 🐛 Bug Fixes

- **domain:** migrate StockItem and StockSummary properties to camelCase ([#91](https://github.com/SandrineCipolla/stockhub_back/issues/91)) ([8a613ec](https://github.com/SandrineCipolla/stockhub_back/commit/8a613ec2cbc420f0160c701298533bbece827491)), closes [#86](https://github.com/SandrineCipolla/stockhub_back/issues/86)

### 📚 Documentation

- **readme:** restore business/technical sections + keep new env links and Docker quickstart ([f7b2e88](https://github.com/SandrineCipolla/stockhub_back/commit/f7b2e8865abd2db4b94093cad1dc1fdeeac66721))
- **readme:** rewrite with multi-environment links, Docker quickstart, Postman envs ([a202ae0](https://github.com/SandrineCipolla/stockhub_back/commit/a202ae0a90219320c38b6befb1ca4129e640a743))

### 🔧 Chores

- update Postman collection with all endpoints and OAuth2 auth ([#88](https://github.com/SandrineCipolla/stockhub_back/issues/88)) ([d6b7834](https://github.com/SandrineCipolla/stockhub_back/commit/d6b783453528cb7b1292d3360e5378f5bf1fd2de))

## [2.4.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.3.0...v2.4.0) (2026-02-27)

### ✨ Features

- implement PATCH and DELETE endpoints for stocks (Issue [#74](https://github.com/SandrineCipolla/stockhub_back/issues/74)) ([#80](https://github.com/SandrineCipolla/stockhub_back/issues/80)) ([b8b3ca0](https://github.com/SandrineCipolla/stockhub_back/commit/b8b3ca0e49e07fde8a3ed52a20ca13fe06cc2eab))

### 🐛 Bug Fixes

- **cors:** allow Vercel preview URLs via VERCEL_PREVIEW_CORS env var ([af4a6ff](https://github.com/SandrineCipolla/stockhub_back/commit/af4a6ff4217c39cad390ab4612b1cb8011b39bcd))
- fix npm audit vulnerabilities ([9d45585](https://github.com/SandrineCipolla/stockhub_back/commit/9d45585f7db314027fe45882fdfcd31476bd0b34))

### ♻️ Code Refactoring

- improve code formatting and structure in StockControllerManipulation and StockRoutesV2 ([997a187](https://github.com/SandrineCipolla/stockhub_back/commit/997a18755dfe47db5c2ba228bd240813dc076de1))

### 📚 Documentation

- add CODEOWNERS file for repository ownership management ([0f7b442](https://github.com/SandrineCipolla/stockhub_back/commit/0f7b4426166b9247ae14884614bc35042e4293c8))
- add guides for code review best practices and logging system ([afe04e8](https://github.com/SandrineCipolla/stockhub_back/commit/afe04e803716224e80957e832f6cca50c14243c0))
- add milestones documentation for RNCP tracking ([7a6371f](https://github.com/SandrineCipolla/stockhub_back/commit/7a6371fd10a6aba856535e06739cc4a2977c52d7))
- create dedicated MILESTONES-GUIDE.md ([8537d29](https://github.com/SandrineCipolla/stockhub_back/commit/8537d29548325f35a84fbeae2586acd7b5e9522a))
- update backend URL to new Azure App Service domain ([284df7d](https://github.com/SandrineCipolla/stockhub_back/commit/284df7d9c8865a81d79fbcc35fb26cd6a81805ee))
- update CLAUDE.md with improved structure and clarity ([eda7f0c](https://github.com/SandrineCipolla/stockhub_back/commit/eda7f0cd3c2a677b3046f0342c9bfa427ca016be))

### 💄 Styles

- format CHANGELOG.md with Prettier ([57c5af6](https://github.com/SandrineCipolla/stockhub_back/commit/57c5af67a2bfe18e078f3573501170738c7538fe))
- improve formatting and consistency in CLAUDE.md ([e2738be](https://github.com/SandrineCipolla/stockhub_back/commit/e2738be263ae28daf7fbe87ea3f6f4bd203fd99d))
- improve formatting and consistency in CLAUDE.md ([1c4651f](https://github.com/SandrineCipolla/stockhub_back/commit/1c4651fa88d631a98dbc4468dbc067b9fa352d42))

### 🔧 Chores

- format issue templates with prettier ([f137bfe](https://github.com/SandrineCipolla/stockhub_back/commit/f137bfe8ee3084e18b05d65fa1233cff40ea4bb9))
- format workflows with prettier ([1e176a6](https://github.com/SandrineCipolla/stockhub_back/commit/1e176a606ee72b6621d7173428374a3b155de716))
- update prettier formatting rules to include YAML files ([d0beaec](https://github.com/SandrineCipolla/stockhub_back/commit/d0beaec735d753bda2a7048134e361602932881a))

### 👷 CI/CD

- lower security audit level to critical only ([a91dcb6](https://github.com/SandrineCipolla/stockhub_back/commit/a91dcb644169bbfb700ee7319e91c4e9dc2518c0))

## [2.3.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.2.0...v2.3.0) (2026-01-29)

### ✨ Features

- (issue 62) authorization phase1 ([#72](https://github.com/SandrineCipolla/stockhub_back/issues/72)) ([cf890f2](https://github.com/SandrineCipolla/stockhub_back/commit/cf890f2f0e7758d21934c447ad4e6006f3936a91))

### 🐛 Bug Fixes

- traiter retours review PR [#40](https://github.com/SandrineCipolla/stockhub_back/issues/40) sur qualité code et logging ([#81](https://github.com/SandrineCipolla/stockhub_back/issues/81)) ([8fab25e](https://github.com/SandrineCipolla/stockhub_back/commit/8fab25e5541665970750f93243a50d1001d182b4))

### 💄 Styles

- format CHANGELOG.md with Prettier ([fc2defb](https://github.com/SandrineCipolla/stockhub_back/commit/fc2defba481d1a3edcd1e0b6cd904967ec392562))

### 🔧 Chores

- rename claude.md to CLAUDE.md for consistency ([ee0cedf](https://github.com/SandrineCipolla/stockhub_back/commit/ee0cedfb2a132be25832200fe219f8fdaf004db1))

## [2.2.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.1.1...v2.2.0) (2026-01-07)

### ✨ Features

- **ci:** Add dedicated Security Audit workflow with dynamic badge (Issue [#45](https://github.com/SandrineCipolla/stockhub_back/issues/45)) ([#76](https://github.com/SandrineCipolla/stockhub_back/issues/76)) ([e49f6ce](https://github.com/SandrineCipolla/stockhub_back/commit/e49f6ce5440c081e6e55ae2533c6bdadad69edc6))
- optimize CI/CD pipeline for faster builds and deployments ([#68](https://github.com/SandrineCipolla/stockhub_back/issues/68)) ([ad257c5](https://github.com/SandrineCipolla/stockhub_back/commit/ad257c5113912e9658e9301fa7992a07cbbaf4a6))

### ⚡ Performance Improvements

- **ci:** further optimize CI/CD pipeline ([#70](https://github.com/SandrineCipolla/stockhub_back/issues/70)) ([5feaf7c](https://github.com/SandrineCipolla/stockhub_back/commit/5feaf7cc1d4fb80e2a286b58e07a57fe524c7795))

### 📚 Documentation

- add Best Practices section from PR [#72](https://github.com/SandrineCipolla/stockhub_back/issues/72) code review ([e297a4c](https://github.com/SandrineCipolla/stockhub_back/commit/e297a4c58f4c8fb0439611d20de4fb959e2b6dd4))
- add claude.md context file for AI assistant sessions ([1e10ba2](https://github.com/SandrineCipolla/stockhub_back/commit/1e10ba24a529521a3bfd6a438cec10f6c48efde0))
- add comprehensive Frontend V2 integration guide ([5f11cdc](https://github.com/SandrineCipolla/stockhub_back/commit/5f11cdc5fad887de428ba91468f7c025a0909a13))
- add Frontend V2 integration to roadmap (Issue [#57](https://github.com/SandrineCipolla/stockhub_back/issues/57)) ([41771f6](https://github.com/SandrineCipolla/stockhub_back/commit/41771f67ceba4c5d8b70af046e6c26c4f3859b61))
- add structured documentation with sessions tracking ([59ead71](https://github.com/SandrineCipolla/stockhub_back/commit/59ead713499da15c07d48157a95da4614a506a85))
- **claude.md:** add rule to avoid type assertions (as) ([af6bebe](https://github.com/SandrineCipolla/stockhub_back/commit/af6bebe34f7330f7974ffb823858978f3d7a0130))
- reorganize documentation files into thematic folders ([75090d6](https://github.com/SandrineCipolla/stockhub_back/commit/75090d6200481618e850f7396f9abb72126c01a6))
- update ROADMAP - mark Issue [#53](https://github.com/SandrineCipolla/stockhub_back/issues/53) as completed (25% CI/CD improvement) ([f2557eb](https://github.com/SandrineCipolla/stockhub_back/commit/f2557ebfa68d5b8dbfa1de86e6ed17a61788cbd6))

### 🔧 Chores

- **db:** add SQL seed scripts for test data ([70ed71c](https://github.com/SandrineCipolla/stockhub_back/commit/70ed71cb022040cfaa3911014d949aa301011b84))
- enforce LF line endings and auto-stage modified files ([6ea75f8](https://github.com/SandrineCipolla/stockhub_back/commit/6ea75f852654053f37e8ec5f5523c0f47dbeb85d))

## [2.1.1](https://github.com/SandrineCipolla/stockhub_back/compare/v2.1.0...v2.1.1) (2025-12-27)

### 📚 Documentation

- ADR-009 - Système d'autorisation hybride (Issue [#44](https://github.com/SandrineCipolla/stockhub_back/issues/44) planning) ([#66](https://github.com/SandrineCipolla/stockhub_back/issues/66)) ([1b8a7fd](https://github.com/SandrineCipolla/stockhub_back/commit/1b8a7fd171281a8d5b7947f3b52492fac03e9f80))

## [2.1.0](https://github.com/SandrineCipolla/stockhub_back/compare/v2.0.0...v2.1.0) (2025-12-27)

### ✨ Features

- **api:** add OpenAPI 3.0 interactive documentation with Swagger UI ([60e9c24](https://github.com/SandrineCipolla/stockhub_back/commit/60e9c2460c12b8c26de5286c196a7d438f3a009c)), closes [#60](https://github.com/SandrineCipolla/stockhub_back/issues/60)
- integrate npm audit into CI/CD pipeline and update dependencies (issue[#45](https://github.com/SandrineCipolla/stockhub_back/issues/45)) ([#59](https://github.com/SandrineCipolla/stockhub_back/issues/59)) ([e0cf0ec](https://github.com/SandrineCipolla/stockhub_back/commit/e0cf0ecc01ab20971591dc6dcc246361ff146c8f))

### 📚 Documentation

- update ROADMAP - mark Issue [#46](https://github.com/SandrineCipolla/stockhub_back/issues/46) (ADRs) as completed ([a2a991a](https://github.com/SandrineCipolla/stockhub_back/commit/a2a991a71e6b2c61f2e604abc646462912c1242f))
- update ROADMAP.md to reflect v2.0.0 and RNCP timeline ([f36a2e5](https://github.com/SandrineCipolla/stockhub_back/commit/f36a2e574ddef4b630d089afd2a64d1336aac0b4))

### 🔧 Chores

- add PR template with Conventional Commits reminder ([4e85fe1](https://github.com/SandrineCipolla/stockhub_back/commit/4e85fe1182e5885df492e1290834654f898c344f))

## [2.0.0](https://github.com/SandrineCipolla/stockhub_back/compare/v1.2.0...v2.0.0) (2025-12-26)

### ⚠ BREAKING CHANGES

- Enable strict TypeScript compiler options and enhanced git hooks

### 🔧 Chores

- clean up ESLint warnings and fix TypeScript errors (Issue [#52](https://github.com/SandrineCipolla/stockhub_back/issues/52)) ([#55](https://github.com/SandrineCipolla/stockhub_back/issues/55)) ([1dd70d7](https://github.com/SandrineCipolla/stockhub_back/commit/1dd70d759a8a2daa0165b58d98dbe03a7b982877))

## [1.2.0](https://github.com/SandrineCipolla/stockhub_back/compare/v1.1.0...v1.2.0) (2025-12-16)

### ✨ Features

- add Azure AD B2C ROPC configuration for E2E tests ([c811fec](https://github.com/SandrineCipolla/stockhub_back/commit/c811fec0d6e797861cf81e35dab10eec19de2995))
- add E2E tests with Playwright for stock management workflow ([f8dbf68](https://github.com/SandrineCipolla/stockhub_back/commit/f8dbf68b9ef5f38d76e674e4a8fffc584ef7fd2c))
- add StockDTO and StockMapper for transforming domain entities to API DTOs ([0d4efe2](https://github.com/SandrineCipolla/stockhub_back/commit/0d4efe2719afec32e46b38bb25a448eade639e7b))
- configure path aliases for cleaner imports ([06ae8a4](https://github.com/SandrineCipolla/stockhub_back/commit/06ae8a4a71a00d7bd2e7b31da82ff5d380320e81))

### 🐛 Bug Fixes

- add MINIMUM_STOCK support and auto-create users on first login ([ee63180](https://github.com/SandrineCipolla/stockhub_back/commit/ee63180d896b1b2cf40fa24bfa8722d54f970604))
- address PR[#40](https://github.com/SandrineCipolla/stockhub_back/issues/40) review feedback on security and logging ([3ccf29c](https://github.com/SandrineCipolla/stockhub_back/commit/3ccf29c2bbe9496b5ad7ded15bfd443294a9a4ab))

### ♻️ Code Refactoring

- simplify import paths and enhance test setup for stock management integration tests ([8e8568c](https://github.com/SandrineCipolla/stockhub_back/commit/8e8568c79c6ec57c35d00170cbce23dfae9219a4))
- update import paths to use path aliases for improved readability ([1a43f79](https://github.com/SandrineCipolla/stockhub_back/commit/1a43f794bc74e89b3e930e9a1da978794013a4fc))

### 📚 Documentation

- add comprehensive E2E testing documentation ([41c2f27](https://github.com/SandrineCipolla/stockhub_back/commit/41c2f27ce3ba2d26e6ad8d27485c69e89e737de1))
- add documentation for PR [#40](https://github.com/SandrineCipolla/stockhub_back/issues/40) review fixes and improvements ([42b98a3](https://github.com/SandrineCipolla/stockhub_back/commit/42b98a381941669894176037895d8b41aa7ca762))
- add roadmap for StockHub backend development phases and tasks ([a7b0d64](https://github.com/SandrineCipolla/stockhub_back/commit/a7b0d646432feef5980644e49253881d2f989b8a))

### 🧪 Tests

- add E2E tests infrastructure with Playwright and Azure AD B2C ([0ed07f5](https://github.com/SandrineCipolla/stockhub_back/commit/0ed07f50dec60932123dccd5875c7c6a10ea6374))

## [1.1.0](https://github.com/SandrineCipolla/stockhub_back/compare/v1.0.0...v1.1.0) (2025-12-10)

### ✨ Features

- add cors middleware ([bb37b4b](https://github.com/SandrineCipolla/stockhub_back/commit/bb37b4b665c3e28ebef11671479d4f8cc3429f57))
- configure CORS from environment ([9daaa24](https://github.com/SandrineCipolla/stockhub_back/commit/9daaa240a0f9b14f27826549be0aa48879073c4e))
- configure CORS from environment ([cae4379](https://github.com/SandrineCipolla/stockhub_back/commit/cae4379c75c698593328a39d3aab7c0cfa4cf97c))
- integrate cors middleware ([38688bf](https://github.com/SandrineCipolla/stockhub_back/commit/38688bf3e7161178a8caf9d70322c9d408322379))

### 🐛 Bug Fixes

- add error handling in AddItemToStockCommandHandler to prevent stack trace exposure ([fa41077](https://github.com/SandrineCipolla/stockhub_back/commit/fa41077ee11381cafb6e6ba0646acc7a7cb5b75b))
- add postinstall script to generate Prisma binaries on Azure…) ([e7d8d6d](https://github.com/SandrineCipolla/stockhub_back/commit/e7d8d6dc6e61108bf8644a2bd0b3961964c23d60))
- add userId parameter to repository.save() call in integration test ([51f755b](https://github.com/SandrineCipolla/stockhub_back/commit/51f755bd331e30917d2265b16a5c1ad76e9321e0))
- ensure Prisma binaries are deployed to Azure App Service ([d47696e](https://github.com/SandrineCipolla/stockhub_back/commit/d47696ed91f9a0bc10415e0a6aad13e408b86e98))
- ensure Prisma binaries are deployed to Azure App Service ([ec47fa5](https://github.com/SandrineCipolla/stockhub_back/commit/ec47fa5b82c41f067fdd8356c1a7d2d26861aaf3))

### ♻️ Code Refactoring

- extract OID validation to reusable private method in StockControllerVisualization ([c7b0c5e](https://github.com/SandrineCipolla/stockhub_back/commit/c7b0c5e610587cb80d6d7e35d2eeb9dce6f34132))
- **repositories:** add PrismaClient dependency injection for testability ([338d3b9](https://github.com/SandrineCipolla/stockhub_back/commit/338d3b92732b2699e68c64d26c6494e214aab658))
- **tests:** extract TestContainer setup to shared helper ([9a30fab](https://github.com/SandrineCipolla/stockhub_back/commit/9a30fab48daab61df051aeee6daf025498167ce1))
- **tests:** rename teardownTestDatabase to closeTestDatabase and update imports ([d4f88c6](https://github.com/SandrineCipolla/stockhub_back/commit/d4f88c619668bb4be22a206b19f438ddf733a6cb))

### 📚 Documentation

- implement DDD/CQRS stock manipulation module documentation ([cf0d548](https://github.com/SandrineCipolla/stockhub_back/commit/cf0d548744d0918c8c47e75101e6b28ac8a37650))

### 🧪 Tests

- add additional parameter to stock save expectation in CreateStockCommandHandler tests ([146ecb9](https://github.com/SandrineCipolla/stockhub_back/commit/146ecb95c97d3c634038b90ebffcb2a57529b05a))
- **integration:** add TestContainers tests for repositories and API ([28b1548](https://github.com/SandrineCipolla/stockhub_back/commit/28b15488ed6113f9ce297dbf4b28f4bd91a9cdeb))

### 🔧 Chores

- remove Azure cost analysis files from tracking ([6879ff1](https://github.com/SandrineCipolla/stockhub_back/commit/6879ff1e5b03bb7079a51c133e0ec440eb81d039))
- update CI configuration to trigger on all branches for pull requests ([18b5d11](https://github.com/SandrineCipolla/stockhub_back/commit/18b5d11c82b83adb295ca2f7edff653605e72887))

### 👷 CI/CD

- setup Release Please for automated versioning ([9673200](https://github.com/SandrineCipolla/stockhub_back/commit/9673200f4e96046e69f9fe994b71a9855bf7e09a))
- update CI configuration to run on all branches for pull requests ([0992e00](https://github.com/SandrineCipolla/stockhub_back/commit/0992e001f6e6a3d9ca5eb0e213a41499ffa34cf8))
- update CI configuration to run on all branches for pull requests ([c0c6235](https://github.com/SandrineCipolla/stockhub_back/commit/c0c62352d24b7a75c4c187354bde2ba0c90c24a8))
