// Tab functionality
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        // Remove active class from all tabs and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding content
        btn.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
        
        // Load data when switching to results or board tab
        if (targetTab === 'results') {
            loadVotingResults();
        } else if (targetTab === 'board') {
            loadBoardPosts();
        }
    });
});

// Vote form submission
const voteForm = document.getElementById('voteForm');
voteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(voteForm);
    const venue = formData.get('venue');
    const voterName = document.getElementById('voterName').value;
    const voterEmail = document.getElementById('voterEmail').value;
    
    if (!venue) {
        showMessage('회식장소를 선택해주세요!', 'error');
        return;
    }
    
    if (!voterName.trim()) {
        showMessage('이름을 입력해주세요!', 'error');
        return;
    }
    
    try {
        const response = await fetch('/api/vote', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                venue: venue,
                voterName: voterName.trim(),
                voterEmail: voterEmail.trim()
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage(result.message, 'success');
            voteForm.reset();
            // Switch to results tab after successful vote
            setTimeout(() => {
                document.querySelector('[data-tab="results"]').click();
            }, 1500);
        } else {
            showMessage(result.error || '투표 중 오류가 발생했습니다.', 'error');
        }
    } catch (error) {
        console.error('Vote submission error:', error);
        showMessage('투표 중 오류가 발생했습니다.', 'error');
    }
});

// Load voting results
async function loadVotingResults() {
    const resultsContainer = document.getElementById('votingResults');
    resultsContainer.innerHTML = '<p class="loading">투표 결과를 불러오는 중...</p>';
    
    try {
        const response = await fetch('/api/votes');
        const votes = await response.json();
        
        if (votes.length === 0) {
            resultsContainer.innerHTML = '<p class="loading">아직 투표가 없습니다. 첫 번째 투표를 해보세요! 🗳️</p>';
            return;
        }
        
        const totalVotes = votes.reduce((sum, vote) => sum + vote.count, 0);
        
        let resultsHTML = '';
        votes.forEach(vote => {
            const percentage = Math.round((vote.count / totalVotes) * 100);
            resultsHTML += `
                <div class="result-item">
                    <div class="result-label">${vote.venue}</div>
                    <div class="result-bar">
                        <div class="result-fill" style="width: ${percentage}%">
                            ${percentage}%
                        </div>
                    </div>
                    <div class="result-count">${vote.count}표</div>
                </div>
            `;
        });
        
        resultsHTML += `<p style="text-align: center; margin-top: 1rem; color: #7f8c8d;">총 ${totalVotes}명이 투표에 참여했습니다.</p>`;
        resultsContainer.innerHTML = resultsHTML;
        
    } catch (error) {
        console.error('Error loading voting results:', error);
        resultsContainer.innerHTML = '<p class="error-message">투표 결과를 불러오는 중 오류가 발생했습니다.</p>';
    }
}

// Board post form submission
const postForm = document.getElementById('postForm');
postForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = document.getElementById('postTitle').value.trim();
    const author = document.getElementById('postAuthor').value.trim();
    const content = document.getElementById('postContent').value.trim();
    
    if (!title || !author || !content) {
        showMessage('모든 필드를 입력해주세요!', 'error');
        return;
    }
    
    try {
        const response = await fetch('/api/board', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, author, content })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage(result.message, 'success');
            postForm.reset();
            loadBoardPosts();
        } else {
            showMessage(result.error || '게시글 등록 중 오류가 발생했습니다.', 'error');
        }
    } catch (error) {
        console.error('Post submission error:', error);
        showMessage('게시글 등록 중 오류가 발생했습니다.', 'error');
    }
});

// Load board posts
async function loadBoardPosts() {
    const postsContainer = document.getElementById('boardPosts');
    postsContainer.innerHTML = '<p class="loading">게시글을 불러오는 중...</p>';
    
    try {
        const response = await fetch('/api/board');
        const posts = await response.json();
        
        if (posts.length === 0) {
            postsContainer.innerHTML = '<p class="loading">아직 게시글이 없습니다. 첫 번째 글을 작성해보세요! ✍️</p>';
            return;
        }
        
        let postsHTML = '';
        posts.forEach(post => {
            const createdAt = new Date(post.created_at).toLocaleString('ko-KR');
            postsHTML += `
                <div class="post-item">
                    <div class="post-header">
                        <h4 class="post-title">${escapeHtml(post.title)}</h4>
                        <div class="post-meta">
                            <span>${escapeHtml(post.author)}</span> • <span>${createdAt}</span>
                        </div>
                    </div>
                    <div class="post-content">${escapeHtml(post.content)}</div>
                </div>
            `;
        });
        
        postsContainer.innerHTML = postsHTML;
        
    } catch (error) {
        console.error('Error loading board posts:', error);
        postsContainer.innerHTML = '<p class="error-message">게시글을 불러오는 중 오류가 발생했습니다.</p>';
    }
}

// Utility functions
function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'success' ? 'success-message' : 'error-message';
    messageDiv.textContent = message;
    
    // Find the active tab content and prepend the message
    const activeTab = document.querySelector('.tab-content.active');
    const firstCard = activeTab.querySelector('.voting-card, .results-card, .board-card');
    firstCard.insertBefore(messageDiv, firstCard.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Load initial data
document.addEventListener('DOMContentLoaded', () => {
    // Load voting results if results tab is active
    if (document.getElementById('results').classList.contains('active')) {
        loadVotingResults();
    }
    // Load board posts if board tab is active
    if (document.getElementById('board').classList.contains('active')) {
        loadBoardPosts();
    }
});