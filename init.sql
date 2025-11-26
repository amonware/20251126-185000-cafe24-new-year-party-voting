-- Initialize Cafe24 voting database
USE cafe24_voting;

-- Create votes table
CREATE TABLE IF NOT EXISTS votes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  venue VARCHAR(255) NOT NULL,
  voter_name VARCHAR(100) NOT NULL,
  voter_email VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create board posts table
CREATE TABLE IF NOT EXISTS board_posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data for testing
INSERT INTO votes (venue, voter_name, voter_email) VALUES
('한식당 - 전통한정식', '김철수', 'kim@cafe24.com'),
('이탈리안 레스토랑', '이영희', 'lee@cafe24.com'),
('한식당 - 전통한정식', '박민수', 'park@cafe24.com'),
('고기집 - 프리미엄 한우', '최지영', 'choi@cafe24.com'),
('이탈리안 레스토랑', '정하나', 'jung@cafe24.com');

INSERT INTO board_posts (title, content, author) VALUES
('신년회 관련 공지사항', '안녕하세요! 2024년 신년회 관련해서 몇 가지 안내드립니다.\n\n1. 날짜: 2024년 1월 26일 (금)\n2. 시간: 오후 6시\n3. 복장: 자유복장\n\n많은 참여 부탁드립니다!', '관리자'),
('회식장소 추천!', '개인적으로 이탈리안 레스토랑 추천드려요! 분위기도 좋고 음식도 맛있어서 회식하기 딱 좋을 것 같습니다. 다들 어떻게 생각하시나요?', '김개발'),
('한우 좋아요!', '고기집도 좋을 것 같아요. 특히 프리미엄 한우로 든든하게 먹으면 새해 기운도 팍팍 날 것 같습니다! 🥩', '이디자인');