// Система загрузки с видео
document.addEventListener('DOMContentLoaded', function() {
    const loader = document.getElementById('loader');
    const loaderVideo = document.querySelector('.loader-video');
    
    if (!loader) {
        return;
    }
    
    if (loaderVideo) {
        loaderVideo.loop = true; // Видео зациклено
        loaderVideo.muted = true;
        loaderVideo.playsInline = true;
        
        const playPromise = loaderVideo.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log('Video autoplay prevented');
            });
        }
    }
    
    // Показываем прелоадер
    loader.style.display = 'flex';
});

// Функция для завершения загрузки (вызывается, когда страница готова)
function completeLoading() {
    const loader = document.getElementById('loader');
    const loaderVideo = document.querySelector('.loader-video');
    
    if (!loader) return;
    
    // Если видео есть, ждем окончания текущего цикла
    if (loaderVideo) {
        // Убираем зацикливание, чтобы видео остановилось после окончания
        loaderVideo.loop = false;
        
        // Если видео уже близко к концу, даем ему доиграть
        const timeLeft = loaderVideo.duration - loaderVideo.currentTime;
        
        if (timeLeft > 0.1) { // Если осталось больше 0.1 секунды
            // Ждем окончания видео
            loaderVideo.addEventListener('ended', function onEnd() {
                loaderVideo.removeEventListener('ended', onEnd);
                hideLoader();
            });
            
            // Запасной таймер на случай, если что-то пойдет не так
            setTimeout(hideLoader, 3000); // Максимум 3 секунды
        } else {
            // Если видео почти закончилось, просто скрываем
            hideLoader();
        }
    } else {
        hideLoader();
    }
    
    function hideLoader() {
        loader.style.opacity = '0';
        loader.style.transition = 'opacity 0.5s';
        setTimeout(() => {
            loader.style.display = 'none';
            if (loaderVideo) {
                loaderVideo.pause(); // Останавливаем видео
            }
        }, 500);
    }
}

// Когда страница полностью загрузилась
window.addEventListener('load', function() {
    // Запускаем процесс завершения, но видео доиграет до конца
    completeLoading();
});

// Инициализация интерактивных элементов
function initInteractiveCards() {
    // Для карточек МОГ
    const unitCards = document.querySelectorAll('.unit-icon-card');
    
    unitCards.forEach(card => {
        card.addEventListener('touchstart', function(e) {
            e.preventDefault();
            
            // Закрываем все другие карточки
            unitCards.forEach(c => {
                if (c !== card) {
                    c.classList.remove('active');
                }
            });
            
            this.classList.toggle('active');
        });
    });
    
    // Для карточек персонала
    const serviceCards = document.querySelectorAll('.service-card');
    
    // Функция для закрытия всех панелей
    function closeAllPanels() {
        serviceCards.forEach(card => {
            card.classList.remove('active');
        });
        document.body.classList.remove('has-active-panel');
    }
    
    serviceCards.forEach(card => {
        // Для десктопа ничего не делаем, CSS работает отлично
        
        // Для мобильных устройств
        card.addEventListener('touchstart', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Проверяем, открыта ли уже эта карточка
            const isActive = this.classList.contains('active');
            
            // Сначала закрываем все
            closeAllPanels();
            
            // Если карточка не была активна, открываем её
            if (!isActive) {
                this.classList.add('active');
                document.body.classList.add('has-active-panel');
            }
        });
        
        // Находим панель внутри карточки
        const panel = card.querySelector('.service-hover-info');
        if (panel) {
            // Предотвращаем закрытие при клике на панель
            panel.addEventListener('touchstart', function(e) {
                e.stopPropagation();
            });
        }
    });
    
    // Закрытие при клике вне карточек (для мобильных)
    document.addEventListener('touchstart', function(e) {
        if (!e.target.closest('.service-card') && !e.target.closest('.unit-icon-card')) {
            closeAllPanels();
            
            // Закрываем также карточки МОГ
            unitCards.forEach(card => {
                card.classList.remove('active');
            });
        }
    });
    
    // Обработка ориентации экрана для мобильных
    function handleResize() {
        if (window.innerWidth > 768) {
            // На десктопе убираем активные классы, так как работает hover
            closeAllPanels();
        }
    }
    
    window.addEventListener('resize', handleResize);
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    initInteractiveCards();
    
    // Системное сообщение
    setTimeout(() => {
        console.log('> СИСТЕМА: Доступ УД-3 подтвержден');
        console.log('> BLACKSPARROW.AIC: Мониторинг активен');
    }, 1000);
});

// Принудительное скрытие прелоадера
setTimeout(function() {
    const loader = document.getElementById('loader');
    if (loader && loader.style.display !== 'none') {
        completeLoading();
    }
}, 10000);
