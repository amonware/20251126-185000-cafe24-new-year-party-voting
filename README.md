# Cafe24 호스팅팀 신년회 회식장소 투표 시스템

카페24 호스팅팀의 2024년 신년회 회식장소를 투표로 결정하는 웹 애플리케이션입니다.

## 주요 기능

- 🗳️ **회식장소 투표**: 5가지 회식장소 중 선택하여 투표
- 📊 **실시간 투표 결과**: 투표 현황을 실시간으로 확인
- 💬 **자유게시판**: 신년회 관련 자유로운 의견 교환
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기 지원

## 기술 스택

- **Backend**: Node.js, Express.js
- **Database**: MariaDB
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Container**: Docker, Docker Compose

## 설치 및 실행

### 1. Docker Compose 사용 (권장)

```bash
# 저장소 클론
git clone <repository-url>
cd cafe24-new-year-party-voting

# Docker Compose로 실행
docker-compose up -d

# 브라우저에서 접속
open http://localhost:3000
```

### 2. 로컬 개발 환경

```bash
# 의존성 설치
npm install

# 환경변수 설정
cp .env.example .env
# .env 파일에서 데이터베이스 정보 수정

# MariaDB 서버 실행 (별도 설치 필요)
# 데이터베이스 생성: cafe24_voting

# 애플리케이션 실행
npm start

# 개발 모드 (nodemon)
npm run dev
```

## 회식장소 옵션

1. **한식당 - 전통한정식**: 정갈한 한정식으로 새해를 시작
2. **이탈리안 레스토랑**: 분위기 좋은 이탈리안 코스요리
3. **일식 오마카세**: 신선한 재료로 만든 특별한 오마카세
4. **고기집 - 프리미엄 한우**: 최고급 한우로 든든한 회식
5. **중식당 - 코스요리**: 다양한 중식 코스로 풍성하게

## API 엔드포인트

### 투표 관련
- `GET /api/votes` - 투표 결과 조회
- `POST /api/vote` - 투표 제출

### 게시판 관련
- `GET /api/board` - 게시글 목록 조회
- `POST /api/board` - 게시글 작성

## 데이터베이스 스키마

### votes 테이블
```sql
CREATE TABLE votes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  venue VARCHAR(255) NOT NULL,
  voter_name VARCHAR(100) NOT NULL,
  voter_email VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### board_posts 테이블
```sql
CREATE TABLE board_posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 환경변수

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=cafe24_voting
PORT=3000
```

## 기여하기

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 라이선스

MIT License

## 연락처

Cafe24 호스팅팀 - hosting@cafe24.com

---

🎉 **즐거운 신년회 되세요!** 🎊