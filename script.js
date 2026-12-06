// Tower of Hanoi
// day 6 - pointer events (works on phone now!), highlights, intro screen

// each pillar is an array (stack). last item = top disk
// 3 = biggest, 1 = smallest

(function () {
  const DISK_PIXEL_HEIGHT = 26;
  const DISK_GAP = 4;
  const BASE_OFFSET = 4; // small clearance above the .disks container's own bottom edge

  // Initial state: all three disks on Pillar A, largest at the bottom.
  let towers = {
    A: [3, 2, 1],
    B: [],
    C: []
  };

  let moveCount = 0;
  let gameWon = false;
  let drag = null;   // active drag state (pointerId, fromTower, size, diskEl, ghost, offsets...), or null

  const $moveCount = $('#move-count');
  const $message = $('#message');
  const $winBanner = $('#win-banner');
  const $finalMoves = $('#final-moves');

  // look at the top disk of a pillar without removing it
  function peek(towerId) {
    const stack = towers[towerId];
    return stack.length ? stack[stack.length - 1] : null;
  }

  function render() {
    ['A', 'B', 'C'].forEach(function (id) {
      const $container = $('#disks-' + id);
      $container.empty();

      const stack = towers[id];
      stack.forEach(function (size, index) {
        const bottom = BASE_OFFSET + index * (DISK_PIXEL_HEIGHT + DISK_GAP);
        const $disk = $('<div>')
          .addClass('disk size-' + size)
          .css('bottom', bottom + 'px')
          .text(size);

        // Only the top disk of a pillar is grabbable.
        if (index === stack.length - 1) {
          $disk.addClass('is-top');
        }

        $disk.appendTo($container);
      });
    });

    $moveCount.text(moveCount);
  }

  function setMessage(text, type) {
    $message.text(text).removeClass('error success').addClass(type || '');
  }

  function clearTowerHighlights() {
    $('.tower').removeClass('drag-over drag-invalid');
  }

  // move is only ok if the target is empty or its top disk is bigger
  function attemptMove(fromId, toId) {
    const movingDisk = peek(fromId);
    const targetTop = peek(toId);

    if (targetTop !== null && movingDisk > targetTop) {
      setMessage(
        'A size ' + movingDisk + ' disk cannot rest on a smaller size ' + targetTop + ' disk.',
        'error'
      );
      return;
    }

    const disk = towers[fromId].pop();
    towers[toId].push(disk);
    moveCount++;

    if (towers.C.length === 3) {
      winGame();
    } else {
      setMessage('Moved disk ' + disk + ' from Pillar ' + fromId + ' to Pillar ' + toId + '.');
    }

    render();
  }

  function winGame() {
    gameWon = true;
    $finalMoves.text(moveCount);
    $winBanner.prop('hidden', false);
    setMessage('All three disks reached Pillar C.', 'success');
  }

  function resetGame() {
    towers = { A: [3, 2, 1], B: [], C: [] };
    moveCount = 0;
    gameWon = false;
    $winBanner.prop('hidden', true);
    setMessage('Press and drag the top disk from Pillar A to another pillar.');
    render();
  }

  // ---- dragging, pointer events so mouse + touch both work ----

  function startDrag(nativeEvent, towerId, diskEl) {
    if (gameWon || drag) return;

    nativeEvent.preventDefault();

    const size = towers[towerId][towers[towerId].length - 1];
    const rect = diskEl.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const ghost = document.createElement('div');
    ghost.className = 'disk size-' + size;
    ghost.textContent = size;
    ghost.style.position = 'fixed';
    ghost.style.left = centerX + 'px';
    ghost.style.top = centerY + 'px';
    ghost.style.margin = '0';
    ghost.style.transform = 'translate(-50%, -50%) scale(1.06)';
    ghost.style.boxShadow = '0 10px 22px rgba(0, 0, 0, 0.35), inset 0 2px 0 rgba(255, 255, 255, 0.35)';
    ghost.style.zIndex = '999';
    ghost.style.pointerEvents = 'none';
    document.body.appendChild(ghost);

    drag = {
      pointerId: nativeEvent.pointerId,
      fromTower: towerId,
      size: size,
      diskEl: diskEl,
      ghost: ghost,
      offsetX: nativeEvent.clientX - centerX,
      offsetY: nativeEvent.clientY - centerY,
      overTower: null
    };

    diskEl.style.visibility = 'hidden';
    document.body.style.cursor = 'grabbing';

    setMessage('Holding disk ' + size + ' from Pillar ' + towerId + '. Drag it onto a pillar and release.');

    document.addEventListener('pointermove', onDragMove);
    document.addEventListener('pointerup', onDragEnd);
    document.addEventListener('pointercancel', onDragCancel);
  }

  function towerUnderPoint(x, y) {
    const el = document.elementFromPoint(x, y);
    const towerEl = el ? el.closest('.tower') : null;
    return towerEl ? towerEl.getAttribute('data-tower') : null;
  }

  function onDragMove(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;

    drag.ghost.style.left = (e.clientX - drag.offsetX) + 'px';
    drag.ghost.style.top = (e.clientY - drag.offsetY) + 'px';

    const towerId = towerUnderPoint(e.clientX, e.clientY);

    if (towerId !== drag.overTower) {
      clearTowerHighlights();
      drag.overTower = towerId;

        if (towerId && towerId !== drag.fromTower) {
        const targetTop = peek(towerId);
        const valid = targetTop === null || drag.size < targetTop;
        $('.tower[data-tower="' + towerId + '"]').addClass(valid ? 'drag-over' : 'drag-invalid');
      }
    }
  }

  function endDrag() {
    document.removeEventListener('pointermove', onDragMove);
    document.removeEventListener('pointerup', onDragEnd);
    document.removeEventListener('pointercancel', onDragCancel);

    clearTowerHighlights();
    document.body.style.cursor = '';
    drag.ghost.remove();
    drag.diskEl.style.visibility = '';
  }

  function onDragEnd(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;

    const fromTower = drag.fromTower;
    const toTower = drag.overTower;
    endDrag();
    drag = null;

    console.log('drop', fromTower, '->', toTower);

    if (!toTower) {
      setMessage('Press and drag the top disk from a pillar to move it.');
      return;
    }

    attemptMove(fromTower, toTower);
  }

  function onDragCancel(e) {
    if (!drag || e.pointerId !== drag.pointerId) return;
    endDrag();
    drag = null;
    setMessage('Move cancelled.');
  }

  $('.towers').on('pointerdown', '.disk.is-top', function (e) {
    const towerId = $(this).parent().attr('id').replace('disks-', '');
    startDrag(e.originalEvent, towerId, this);
  });

  $('#reset-btn, #play-again-btn').on('click', resetGame);

  $('#start-btn').on('click', function () {
    $('#intro-overlay').prop('hidden', true);
  });

  render();
})();
