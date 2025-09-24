document.addEventListener('DOMContentLoaded', function() {
    // Zoom functionality
    const zoomInBtn = document.getElementById('zoom-in');
    const zoomOutBtn = document.getElementById('zoom-out');
    const zoomLevel = document.getElementById('zoom-level');
    const canvasContainer = document.getElementById('canvas-container');
    let currentZoom = 100;

    zoomInBtn.addEventListener('click', function() {
        if (currentZoom < 200) {
            currentZoom += 10;
            updateZoom();
        }
    });

    zoomOutBtn.addEventListener('click', function() {
        if (currentZoom > 30) {
            currentZoom -= 10;
            updateZoom();
        }
    });

    function updateZoom() {
        const scale = currentZoom / 100;
        canvasContainer.style.transform = `scale(${scale})`;
        zoomLevel.textContent = `${currentZoom}%`;
    }

    // Page management
    const addPageBtn = document.getElementById('add-page');
    const duplicatePageBtn = document.getElementById('duplicate-page');
    const deletePageBtn = document.getElementById('delete-page');
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');
    const currentPageEl = document.getElementById('current-page');
    const totalPagesEl = document.getElementById('total-pages');
    
    let pages = [1];
    let currentPageIndex = 0;

    function updatePageControls() {
        currentPageEl.textContent = currentPageIndex + 1;
        totalPagesEl.textContent = pages.length;
        
        prevPageBtn.disabled = currentPageIndex === 0;
        nextPageBtn.disabled = currentPageIndex === pages.length - 1;
        deletePageBtn.disabled = pages.length === 1;
    }

    addPageBtn.addEventListener('click', function() {
        pages.push(pages.length + 1);
        currentPageIndex = pages.length - 1;
        updatePageControls();
    });

    duplicatePageBtn.addEventListener('click', function() {
        pages.splice(currentPageIndex + 1, 0, `Copy of ${pages[currentPageIndex]}`);
        currentPageIndex++;
        updatePageControls();
    });

    deletePageBtn.addEventListener('click', function() {
        if (pages.length > 1) {
            pages.splice(currentPageIndex, 1);
            if (currentPageIndex >= pages.length) {
                currentPageIndex = pages.length - 1;
            }
            updatePageControls();
        }
    });

    prevPageBtn.addEventListener('click', function() {
        if (currentPageIndex > 0) {
            currentPageIndex--;
            updatePageControls();
        }
    });

    nextPageBtn.addEventListener('click', function() {
        if (currentPageIndex < pages.length - 1) {
            currentPageIndex++;
            updatePageControls();
        }
    });

    // Tool selection
    const toolButtons = document.querySelectorAll('.tool-btn');
    toolButtons.forEach(button => {
        button.addEventListener('click', function() {
            toolButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const tool = this.getAttribute('data-tool');
            console.log(`Selected tool: ${tool}`);
            
            if (tool === 'upload') {
                document.getElementById('upload-modal').classList.remove('hidden');
            }
        });
    });

    // Modal controls
    const uploadModal = document.getElementById('upload-modal');
    const closeUploadModal = document.getElementById('close-upload-modal');
    const templatesModal = document.getElementById('templates-modal');
    const closeTemplatesModal = document.getElementById('close-templates-modal');

    closeUploadModal.addEventListener('click', function() {
        uploadModal.classList.add('hidden');
    });

    closeTemplatesModal.addEventListener('click', function() {
        templatesModal.classList.add('hidden');
    });

    // Click outside modal to close
    window.addEventListener('click', function(event) {
        if (event.target === uploadModal) {
            uploadModal.classList.add('hidden');
        }
        if (event.target === templatesModal) {
            templatesModal.classList.add('hidden');
        }
    });

    // Download button
    const downloadBtn = document.getElementById('download-btn');
    downloadBtn.addEventListener('click', function() {
        alert('Download functionality would be implemented here');
    });

    // Share button
    const shareBtn = document.getElementById('share-btn');
    shareBtn.addEventListener('click', function() {
        alert('Share functionality would be implemented here');
    });

    // Initialize page controls
    updatePageControls();
});


// Mobile sidebar toggles
const toggleLeftSidebar = document.getElementById('toggle-left-sidebar');
const toggleRightSidebar = document.getElementById('toggle-right-sidebar');
const leftSidebar = document.getElementById('left-sidebar');
const rightSidebar = document.getElementById('right-sidebar');

if (toggleLeftSidebar) {
    toggleLeftSidebar.addEventListener('click', function() {
        leftSidebar.classList.toggle('hidden');
        rightSidebar.classList.add('hidden');
    });
}

if (toggleRightSidebar) {
    toggleRightSidebar.addEventListener('click', function() {
        rightSidebar.classList.toggle('hidden');
        leftSidebar.classList.add('hidden');
    });
}

// Mobile zoom controls
const mobileZoomIn = document.getElementById('mobile-zoom-in');
const mobileZoomOut = document.getElementById('mobile-zoom-out');
const mobileZoomLevel = document.getElementById('mobile-zoom-level');

if (mobileZoomIn) {
    mobileZoomIn.addEventListener('click', function() {
        if (currentZoom < 200) {
            currentZoom += 10;
            updateZoom();
        }
    });
}

if (mobileZoomOut) {
    mobileZoomOut.addEventListener('click', function() {
        if (currentZoom > 30) {
            currentZoom -= 10;
            updateZoom();
        }
    });
}

// Update both zoom displays
function updateZoom() {
    const scale = currentZoom / 100;
    canvasContainer.style.transform = `scale(${scale})`;
    zoomLevel.textContent = `${currentZoom}%`;
    if (mobileZoomLevel) {
        mobileZoomLevel.textContent = `${currentZoom}%`;
    }
}

// Handle window resize
function handleResize() {
    const canvasContainer = document.getElementById('canvas-container');
    if (window.innerWidth < 768) {
        // Mobile layout
        canvasContainer.style.width = '95vw';
        canvasContainer.style.height = 'calc(95vw * 0.75)';
    } else {
        // Desktop layout
        canvasContainer.style.width = '800px';
        canvasContainer.style.height = '600px';
    }
}

window.addEventListener('resize', handleResize);
handleResize(); // Initial call

document.addEventListener('DOMContentLoaded', function() {
    // Mobile sidebar elements
    const toggleLeftSidebar = document.getElementById('toggle-left-sidebar');
    const toggleRightSidebar = document.getElementById('toggle-right-sidebar');
    const leftSidebar = document.getElementById('left-sidebar');
    const rightSidebar = document.getElementById('right-sidebar');
    const overlay = document.getElementById('overlay');
    let activeSidebar = null;

    // Function to close all sidebars
    function closeAllSidebars() {
        leftSidebar.classList.remove('active');
        rightSidebar.classList.remove('active');
        overlay.classList.remove('active');
        activeSidebar = null;
    }

    // Toggle left sidebar
    if (toggleLeftSidebar) {
        toggleLeftSidebar.addEventListener('click', function(e) {
            e.stopPropagation();
            if (activeSidebar === 'left') {
                closeAllSidebars();
            } else {
                closeAllSidebars();
                leftSidebar.classList.add('active');
                overlay.classList.add('active');
                activeSidebar = 'left';
            }
        });
    }

    // Toggle right sidebar
    if (toggleRightSidebar) {
        toggleRightSidebar.addEventListener('click', function(e) {
            e.stopPropagation();
            if (activeSidebar === 'right') {
                closeAllSidebars();
            } else {
                closeAllSidebars();
                rightSidebar.classList.add('active');
                overlay.classList.add('active');
                activeSidebar = 'right';
            }
        });
    }

    // Close sidebar when clicking overlay
    if (overlay) {
        overlay.addEventListener('click', closeAllSidebars);
    }

    // Close sidebar when clicking outside on desktop
    document.addEventListener('click', function(e) {
        if (window.innerWidth >= 768) return;
        if (activeSidebar && !e.target.closest('#left-sidebar') && !e.target.closest('#right-sidebar')) {
            closeAllSidebars();
        }
    });

    // Handle window resize
    function handleResize() {
        const canvasContainer = document.getElementById('canvas-container');
        
        // Reset sidebars on desktop view
        if (window.innerWidth >= 768) {
            closeAllSidebars();
            leftSidebar.classList.remove('hidden');
            rightSidebar.classList.remove('hidden');
        } else {
            leftSidebar.classList.add('hidden');
            rightSidebar.classList.add('hidden');
        }

        // Adjust canvas size
        if (window.innerWidth < 768) {
            canvasContainer.style.width = '95vw';
            canvasContainer.style.height = 'calc(95vw * 0.75)';
        } else {
            canvasContainer.style.width = '800px';
            canvasContainer.style.height = '600px';
        }
    }

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call

    // Zoom functionality (same as before but with mobile support)
    const zoomInBtns = document.querySelectorAll('#zoom-in, #mobile-zoom-in');
    const zoomOutBtns = document.querySelectorAll('#zoom-out, #mobile-zoom-out');
    const zoomLevels = document.querySelectorAll('#zoom-level, #mobile-zoom-level');
    const canvasContainer = document.getElementById('canvas-container');
    let currentZoom = 100;

    function updateZoom() {
        const scale = currentZoom / 100;
        canvasContainer.style.transform = `scale(${scale})`;
        zoomLevels.forEach(el => el.textContent = `${currentZoom}%`);
    }

    zoomInBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (currentZoom < 200) {
                currentZoom += 10;
                updateZoom();
            }
        });
    });

    zoomOutBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (currentZoom > 30) {
                currentZoom -= 10;
                updateZoom();
            }
        });
    });
});