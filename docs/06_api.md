# API 명세서

### 로그인 (O00D0 · O01D1 · O02D1)

| Method | Path               | 입력값                  | 응답                                                        |
| ------ | ------------------ | ----------------------- | ----------------------------------------------------------- |
| POST   | /api/auth/login    | { id, password }        | { accessToken, refreshToken, userId, hasProfile, hasPlate } |
| POST   | /api/auth/signup   | { id, email, password } | { userId }                                                  |
| GET    | /api/auth/check-id | ?id                     | { available }                                               |
| POST   | /api/auth/refresh  | { refreshToken }        | { accessToken }                                             |
| POST   | /api/auth/logout   | { refreshToken }        | { }                                                         |

로그인 응답의 hasProfile · hasPlate가 false면 프로필 입력(O03D1) · 번호판 발급(O04D1)으로 보낸다. 스플래시(O00D0)는 refresh로 자동 로그인을 판단한다.

### 프로필 입력 · 번호판 발급 (O03D1 · O04D1)

| Method | Path                  | 입력값                          | 응답                                    |
| ------ | --------------------- | ------------------------------- | --------------------------------------- |
| POST   | /api/users/me/profile | { region, nickname, hobbies[] } | { userId, region, nickname, hobbies[] } |
| POST   | /api/users/me/plate   | -                               | { plateNumber, region }                 |

번호판은 서버가 고유 번호로 만들고, 이미 있으면 409를 돌려준다. region이 번호판 색을 정한다.

### 맵 · 스팟 (M00D0 · M01M1 · M02M1)

| Method | Path               | 입력값                                                               | 응답                                                                                                                                                                        |
| ------ | ------------------ | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET    | /api/spots         | ?lat, lng, radius, category                                          | { spots: [{ spotId, lat, lng, category, plateNumber, isMine }] }                                                                                                            |
| GET    | /api/spots/:spotId | -                                                                    | { spotId, host: { userId, plateNumber }, category, place: { name, lat, lng }, startsAt, memberCount, maxMembers, description, autoAccept, status, myRequestStatus, roomId } |
| GET    | /api/places        | ?query                                                               | { places: [{ placeId, name, address, lat, lng }] }                                                                                                                          |
| POST   | /api/spots         | { category, placeId, startsAt, maxMembers, description, autoAccept } | { spotId }                                                                                                                                                                  |
| PATCH  | /api/spots/:spotId | { autoAccept }                                                       | { spotId, autoAccept }                                                                                                                                                      |
| DELETE | /api/spots/:spotId | -                                                                    | { }                                                                                                                                                                         |

- 맵에는 열린(OPEN) 스팟만 보이고, 차단한 사용자의 스팟은 빠진다.
- 장소는 /api/places에서 고른 공공시설만 가능하다. 한 사람은 스팟을 하나만 띄울 수 있다.
- 인원이 차거나 약속 시간이 지나면 서버가 스팟을 CLOSED로 바꾼다.

### 스팟 신청 (M01M1 · M03D1)

| Method | Path                                   | 입력값     | 응답                                                                                        |
| ------ | -------------------------------------- | ---------- | ------------------------------------------------------------------------------------------- |
| POST   | /api/spots/:spotId/requests            | -          | { requestId, status, roomId }                                                               |
| GET    | /api/spots/:spotId/requests            | -          | { requests: [{ requestId, user: { userId, plateNumber, nickname }, status, requestedAt }] } |
| PATCH  | /api/spots/:spotId/requests/:requestId | { status } | { requestId, status, roomId }                                                               |

- Spotto! 버튼은 첫 번째 API다. 자동 수락 스팟이면 바로 ACCEPTED와 roomId가 오고, 아니면 PENDING이 온다.
- 수락 · 거절은 스팟 주인만 할 수 있다. 첫 수락 때 채팅방과 약속이 만들어지고, 이후 수락된 사람은 같은 방에 들어간다.
- 중복 신청이나 인원이 찬 스팟은 409를 돌려준다.

### 채팅 (C00D0 · C01D1 · C02M1 · R00D0)

| Method | Path                          | 입력값               | 응답                                                                                                                                        |
| ------ | ----------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| GET    | /api/rooms                    | -                    | { rooms: [{ roomId, name, memberCount, lastMessage, lastMessageAt, unreadCount }] }                                                         |
| GET    | /api/rooms/:roomId            | -                    | { roomId, name, members: [{ userId, plateNumber, nickname }], appointment: { appointmentId, startsAt, place, category, canVerify }, muted } |
| GET    | /api/rooms/:roomId/messages   | ?cursor, limit       | { messages: [{ messageId, senderId, type, content, sentAt }], nextCursor }                                                                  |
| POST   | /api/rooms/:roomId/messages   | { type, content }    | { messageId, sentAt }                                                                                                                       |
| POST   | /api/uploads/images           | { file } (multipart) | { imageUrl }                                                                                                                                |
| PATCH  | /api/rooms/:roomId/settings   | { muted }            | { muted }                                                                                                                                   |
| DELETE | /api/rooms/:roomId/members/me | -                    | { }                                                                                                                                         |
| POST   | /api/rooms/direct             | { friendId }         | { roomId }                                                                                                                                  |

- canVerify가 true일 때(약속 당일)만 만남 인증 버튼을 연다.
- type은 TEXT 또는 IMAGE다. 이미지는 먼저 업로드하고 받은 imageUrl을 content에 넣는다.
- 1:1 채팅(/api/rooms/direct)은 친구만 가능하고, 이미 방이 있으면 그 방의 roomId를 돌려준다.
- 방을 나가도 만남 기록과 카드는 남는다.

### 약속 잡기 (C03M1)

| Method | Path                            | 입력값                          | 응답                                         |
| ------ | ------------------------------- | ------------------------------- | -------------------------------------------- |
| POST   | /api/rooms/:roomId/appointments | { startsAt, placeId, category } | { appointmentId, startsAt, place, category } |

방 멤버가 모두 친구일 때만 약속을 잡을 수 있다. 스팟으로 만들어진 방은 수락할 때 약속이 자동으로 생긴다.

### 만남 인증 (R01D1 · R02M1 · R03M1 · R04M1)

| Method | Path                                | 입력값      | 응답                                                                                                                                                                             |
| ------ | ----------------------------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| POST   | /api/appointments/:appointmentId/qr | -           | { qrToken, expiresAt }                                                                                                                                                           |
| POST   | /api/encounters/verify              | { qrToken } | { encounterId, recordId, results: { newCards: [{ userId, plateNumber, region, grade }], gradeUps: [{ userId, plateNumber, from, to }], newBadges: [{ badgeId, name, level }] } } |

- QR은 스팟이나 약속을 만든 사람만, 약속 당일에만 발급된다. 60초마다 새로 받는다.
- 스캔한 사람은 verify 응답으로, QR을 보여준 사람은 encounter:verified 이벤트로 같은 results를 받는다.
- 앱은 newCards가 있으면 R02M1, gradeUps가 있으면 R03M1, newBadges가 있으면 R04M1을 띄우고 R05D1로 넘어간다. 빈 배열이면 그 모달은 건너뛴다.
- 같은 친구와의 만남 횟수는 하루 최대 1회만 오른다. 등급은 3회 실버, 6회 골드, 10회 레전드다.

### 만남 기록 (R00D0 · R05D1 · R06D1)

| Method | Path                   | 입력값                      | 응답                                                                                                                                                  |
| ------ | ---------------------- | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| GET    | /api/records           | ?friendId, category, cursor | { records: [{ recordId, date, place, category, friends: [{ userId, plateNumber }] }], friendSummary: { grade, meetCount, remainToNext }, nextCursor } |
| GET    | /api/records/:recordId | -                           | { recordId, date, place, category, friends: [{ userId, plateNumber }], memo, photoUrls[] }                                                            |
| PATCH  | /api/records/:recordId | { memo, photoUrls[] }       | { recordId, memo, photoUrls[] }                                                                                                                       |
| DELETE | /api/records/:recordId | -                           | { }                                                                                                                                                   |

- 만남 기록은 QR 인증이 성공하면 자동으로 만들어진다(카테고리 · 장소 · 날짜 · 친구). R05D1은 PATCH로 메모와 사진만 추가한다.
- friendSummary는 friendId로 필터했을 때만 온다.
- 기록을 삭제해도 만남 횟수와 카드 등급은 그대로다.

### 프로필 (P00D0 · P02D1 · P04M1)

| Method | Path                     | 입력값                                   | 응답                                                                                                            |
| ------ | ------------------------ | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| GET    | /api/users/me            | -                                        | { userId, plateNumber, region, nickname, hobbies[], friendCount, badges: [{ badgeId, name, level, acquired }] } |
| PATCH  | /api/users/me            | { nickname, hobbies[] }                  | { userId, nickname, hobbies[] }                                                                                 |
| GET    | /api/users/:userId       | -                                        | { userId, plateNumber, region, nickname, hobbies[], featuredBadges[], friendship: { grade, meetCount } }        |
| POST   | /api/users/:userId/block | -                                        | { }                                                                                                             |
| DELETE | /api/users/:userId/block | -                                        | { }                                                                                                             |
| POST   | /api/reports             | { targetUserId, roomId, reason, detail } | { reportId }                                                                                                    |

- 번호판과 지역은 바꿀 수 없다. PATCH에 넣으면 400이다.
- 상대 프로필은 위치를 내려주지 않는다. friendship은 친구일 때만 오고 아니면 null이다.
- 차단하면 서로의 스팟과 프로필이 보이지 않는다. 신고 reason은 SPAM · ABUSE · INAPPROPRIATE · ETC다.

### 번호판 콜렉션 · 뱃지 (P01M1 · P03D1)

| Method | Path                 | 입력값 | 응답                                                                                                      |
| ------ | -------------------- | ------ | --------------------------------------------------------------------------------------------------------- |
| GET    | /api/cards           | ?sort  | { summary: { legend, gold, silver, common }, cards: [{ userId, plateNumber, region, grade, lastMetAt }] } |
| GET    | /api/badges/:badgeId | -      | { badgeId, name, condition, level, acquiredAt, currentCount, remainToNext }                               |

- sort는 recent(최근 만남순) 또는 grade(등급순)다. 카드를 누르면 /api/records?friendId로 그 친구의 기록을 불러온다.
- 뱃지 목록은 /api/users/me 응답에 들어 있다. 못 받은 뱃지는 acquiredAt이 null이다.

### 실시간 이벤트 (WebSocket)

연결 주소는 `/ws?token={accessToken}`이다.

| 이벤트              | 받는 사람        | 데이터                                                 |
| ------------------- | ---------------- | ------------------------------------------------------ |
| message:new         | 방 멤버          | { roomId, messageId, senderId, type, content, sentAt } |
| request:new         | 스팟 주인        | { spotId, requestId, user: { plateNumber, nickname } } |
| request:accepted    | 신청자           | { spotId, roomId }                                     |
| appointment:created | 방 멤버          | { roomId, appointmentId, startsAt, place, category }   |
| encounter:verified  | QR을 보여준 사람 | { encounterId, recordId, results }                     |

### 푸시 알림 (O01D1 · P00D0)

| Method | Path                   | 입력값                  | 응답         |
| ------ | ---------------------- | ----------------------- | ------------ |
| POST   | /api/devices           | { pushToken, platform } | { deviceId } |
| DELETE | /api/devices/:deviceId | -                       | { }          |

- 로그인하면 기기 토큰을 등록하고, 로그아웃할 때 지운다. platform은 IOS 또는 ANDROID다.
- 앱이 켜져 있으면 WebSocket 이벤트로, 꺼져 있으면 FCM 푸시로 알림을 보낸다.

| 푸시 종류                | 받는 사람   | 누르면 이동 |
| ------------------------ | ----------- | ----------- |
| Spotto! 신청 도착        | 스팟 주인   | M03D1       |
| 신청 승인                | 신청자      | C01D1       |
| 새 채팅 메시지           | 방 멤버     | C01D1       |
| 약속 당일 만남 인증 알림 | 약속 참여자 | C01D1       |

### 코드값

| 항목          | 값                                                                                                                                  |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| category      | SPORTS 스포츠카 · FOOD 푸드트럭 · SHOPPING 쇼핑카트 · CULTURE 리무진 · ENTERTAINMENT 스케이트보드 · TRAVEL 캠핑카 · CRAFT 장난감 차 |
| grade         | COMMON 일반 · SILVER 실버 · GOLD 골드 · LEGEND 레전드                                                                               |
| status (신청) | NONE · PENDING 기다리는 중 · ACCEPTED 승인 · REJECTED 거절                                                                          |
| status (스팟) | OPEN · FULL · CLOSED                                                                                                                |
| level (뱃지)  | BRONZE · SILVER · GOLD · SINGLE                                                                                                     |
| badgeId       | SPORTS · FOOD · SHOPPING · CULTURE · ENTERTAINMENT · TRAVEL · CRAFT · FRIENDS · ALL_ROUNDER · BEST_FRIEND                           |
