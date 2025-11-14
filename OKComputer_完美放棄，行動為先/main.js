// 60% Rule Trading Website JavaScript
// Main functionality and animations

// Global variables
let readinessChart;
let p5Instance;

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeP5Background();
    initializeReadinessChart();
    initializeReadinessSlider();
    initializeOpportunityCalculator();
    initializeScrollAnimations();
    initializeNavigation();
});

// P5.js background animation
function initializeP5Background() {
    const sketch = (p) => {
        let particles = [];
        let connections = [];
        
        p.setup = () => {
            const canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('p5-background');
            
            // Create particles
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 4)
                });
            }
        };
        
        p.draw = () => {
            p.clear();
            
            // Update and draw particles
            for (let particle of particles) {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(245, 158, 11, 100);
                p.noStroke();
                p.circle(particle.x, particle.y, particle.size);
            }
            
            // Draw connections
            p.stroke(245, 158, 11, 50);
            p.strokeWeight(1);
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    let dist = p.dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    if (dist < 100) {
                        p.line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
                    }
                }
            }
        };
        
        p.windowResized = () => {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    };
    
    p5Instance = new p5(sketch);
}

// Initialize readiness chart
function initializeReadinessChart() {
    const chartDom = document.getElementById('readiness-chart');
    readinessChart = echarts.init(chartDom);
    
    const option = {
        backgroundColor: 'transparent',
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            borderColor: '#f59e0b',
            textStyle: {
                color: '#ffffff'
            }
        },
        xAxis: {
            type: 'category',
            data: ['0%', '20%', '40%', '60%', '80%', '100%'],
            axisLine: {
                lineStyle: {
                    color: '#6b7280'
                }
            },
            axisLabel: {
                color: '#9ca3af'
            }
        },
        yAxis: {
            type: 'value',
            name: '成功率',
            axisLine: {
                lineStyle: {
                    color: '#6b7280'
                }
            },
            axisLabel: {
                color: '#9ca3af'
            },
            splitLine: {
                lineStyle: {
                    color: '#374151'
                }
            }
        },
        series: [{
            name: '行動成功率',
            type: 'line',
            data: [0, 15, 35, 70, 85, 95],
            lineStyle: {
                color: '#f59e0b',
                width: 3
            },
            itemStyle: {
                color: '#f59e0b'
            },
            areaStyle: {
                color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: [{
                        offset: 0, color: 'rgba(245, 158, 11, 0.3)'
                    }, {
                        offset: 1, color: 'rgba(245, 158, 11, 0.05)'
                    }]
                }
            },
            markPoint: {
                data: [{
                    name: '60%最佳點',
                    coord: ['60%', 70],
                    value: '60%規則',
                    itemStyle: {
                        color: '#059669'
                    }
                }]
            }
        }]
    };
    
    readinessChart.setOption(option);
}

// Initialize readiness slider
function initializeReadinessSlider() {
    const slider = document.getElementById('readiness-slider');
    const valueDisplay = document.getElementById('readiness-value');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const recommendationText = document.getElementById('recommendation-text');
    
    slider.addEventListener('input', function() {
        const value = parseInt(this.value);
        
        // Update displays
        valueDisplay.textContent = value + '%';
        progressBar.style.width = value + '%';
        progressText.textContent = value + '%';
        
        // Update recommendation
        updateRecommendation(value);
        
        // Animate progress bar
        anime({
            targets: progressBar,
            width: value + '%',
            duration: 800,
            easing: 'easeOutQuart'
        });
        
        // Update chart highlight
        updateChartHighlight(value);
    });
}

// Update recommendation based on readiness level
function updateRecommendation(readiness) {
    const recommendationText = document.getElementById('recommendation-text');
    let recommendation = '';
    
    if (readiness < 30) {
        recommendation = '建議繼續學習和觀察，加強基礎知識儲備。不要急於行動。';
    } else if (readiness < 50) {
        recommendation = '可以開始小額試水，同時繼續提升技能和知識。';
    } else if (readiness < 70) {
        recommendation = '這是最佳行動時機！果斷執行你的交易策略。';
    } else if (readiness < 90) {
        recommendation = '準備度很高，但要注意不要過度分析，保持行動力。';
    } else {
        recommendation = '準備過度！可能已經錯過最佳時機，考慮下一個機會。';
    }
    
    recommendationText.textContent = recommendation;
    
    // Animate text change
    anime({
        targets: recommendationText,
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutQuart'
    });
}

// Update chart highlight
function updateChartHighlight(readiness) {
    const option = readinessChart.getOption();
    
    // Remove existing markPoint
    if (option.series[0].markPoint) {
        delete option.series[0].markPoint;
    }
    
    // Add new highlight if around 60%
    if (readiness >= 55 && readiness <= 65) {
        option.series[0].markPoint = {
            data: [{
                name: '當前位置',
                coord: [readiness + '%', 70],
                value: '最佳點',
                itemStyle: {
                    color: '#059669'
                }
            }]
        };
    }
    
    readinessChart.setOption(option);
}

// Initialize opportunity cost calculator
function initializeOpportunityCalculator() {
    const waitDays = document.getElementById('wait-days');
    const dailyReturn = document.getElementById('daily-return');
    const investmentAmount = document.getElementById('investment-amount');
    const successRate = document.getElementById('success-rate');
    
    const lostProfit = document.getElementById('lost-profit');
    const actionProfit = document.getElementById('action-profit');
    const netBenefit = document.getElementById('net-benefit');
    
    function calculateOpportunityCost() {
        const days = parseInt(waitDays.value) || 0;
        const dailyRet = parseFloat(dailyReturn.value) / 100 || 0;
        const amount = parseFloat(investmentAmount.value) || 0;
        const rate = parseFloat(successRate.value) / 100 || 0;
        
        // Calculate lost profit from waiting
        const totalLostProfit = amount * dailyRet * days;
        
        // Calculate expected profit from 60% action
        const actionExpectedProfit = amount * dailyRet * days * rate;
        
        // Calculate net benefit
        const netBenefitValue = actionExpectedProfit - totalLostProfit;
        
        // Update displays with animation
        animateNumber(lostProfit, totalLostProfit, '¥');
        animateNumber(actionProfit, actionExpectedProfit, '¥');
        animateNumber(netBenefit, netBenefitValue, '¥');
    }
    
    // Add event listeners
    [waitDays, dailyReturn, investmentAmount, successRate].forEach(element => {
        element.addEventListener('input', calculateOpportunityCost);
    });
    
    // Initial calculation
    calculateOpportunityCost();
}

// Animate number changes
function animateNumber(element, targetValue, prefix = '') {
    const currentValue = parseFloat(element.textContent.replace(/[^0-9.-]/g, '')) || 0;
    
    anime({
        targets: { value: currentValue },
        value: targetValue,
        duration: 1000,
        easing: 'easeOutQuart',
        update: function(anim) {
            const value = anim.animatables[0].target.value;
            element.textContent = prefix + Math.round(value).toLocaleString();
        }
    });
}

// Initialize scroll animations
function initializeScrollAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all glass cards
    document.querySelectorAll('.glass-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialize navigation
function initializeNavigation() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Update active navigation on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('text-yellow-400');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('text-yellow-400');
            }
        });
    });
}

// Utility functions
function scrollToCalculator() {
    document.getElementById('calculator').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function scrollToStory() {
    document.getElementById('story').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Trading mindset test functionality
function initializeMindsetTest() {
    const questions = [
        {
            question: "當你看到一個交易機會時，你的第一反應是？",
            options: [
                { text: "立即分析所有可能的風險", score: 1 },
                { text: "快速評估後考慮行動", score: 2 },
                { text: "等待更多確認信號", score: 1 },
                { text: "果斷行動", score: 3 }
            ]
        },
        {
            question: "你認為完美的交易入場點是？",
            options: [
                { text: "必須100%確定", score: 1 },
                { text: "有60-70%把握就夠了", score: 3 },
                { text: "需要80-90%的把握", score: 2 },
                { text: "50%把握就可以", score: 2 }
            ]
        },
        {
            question: "當交易出現小額虧損時，你會？",
            options: [
                { text: "立即止損離場", score: 3 },
                { text: "等待反彈", score: 1 },
                { text: "加倉攤平", score: 1 },
                { text: "按計劃執行", score: 2 }
            ]
        }
    ];
    
    let currentQuestion = 0;
    let totalScore = 0;
    
    function showQuestion() {
        // Implementation for mindset test
        console.log("Mindset test question:", currentQuestion);
    }
    
    window.startMindsetTest = function() {
        currentQuestion = 0;
        totalScore = 0;
        showQuestion();
    };
}

// Risk calculator functionality
function initializeRiskCalculator() {
    window.calculateRisk = function() {
        const entryPrice = parseFloat(document.getElementById('entry-price')?.value) || 0;
        const stopLoss = parseFloat(document.getElementById('stop-loss')?.value) || 0;
        const positionSize = parseFloat(document.getElementById('position-size')?.value) || 0;
        
        const riskPerShare = Math.abs(entryPrice - stopLoss);
        const totalRisk = riskPerShare * positionSize;
        
        // Update risk display
        const riskDisplay = document.getElementById('total-risk');
        if (riskDisplay) {
            riskDisplay.textContent = '¥' + totalRisk.toLocaleString();
        }
        
        return totalRisk;
    };
}

// Initialize additional functionality
initializeMindsetTest();
initializeRiskCalculator();

// Export functions for global access
window.scrollToCalculator = scrollToCalculator;
window.scrollToStory = scrollToStory;