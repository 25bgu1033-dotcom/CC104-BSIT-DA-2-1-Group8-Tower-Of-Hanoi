// Tower of Hanoi — CC104 Game Project
//
// Data structure: each pillar (A, B, C) is a JavaScript array used as a
// STACK. Index 0 is the bottom of the pillar; the LAST element is the
// top disk — the only one that can legally be moved. Disk size is
// stored as a number (3 = largest, 1 = smallest), so comparing two
// numbers is how we enforce "never place a larger disk on a smaller one."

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

  // PEEK — look at the top disk of a pillar without removing it.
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

  // Validation algorithm: a move is only legal if the destination pillar
  // is empty, or its top disk is larger than the disk being moved.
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

    // POP the disk off the source stack, PUSH it onto the destination stack.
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
    $('#intro-overlay').prop('hidden', false);
    setMessage('Press and drag the top disk from Pillar A to another pillar.');
    render();
  }

  // ---- hold-and-drag movement, via Pointer Events (mouse, touch, and pen) ----

  // Picking up a disk: remember where the drag started, hide the real disk,
  // and drop in a floating "ghost" copy that tracks the pointer.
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

  // Which pillar (if any) is under a given point on screen.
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

      // Highlight the pillar under the pointer gold if dropping there would
      // be legal, red if it wouldn't. Hovering back over the source pillar
      // gets no highlight — releasing there just cancels the move.
      if (towerId && towerId !== drag.fromTower) {
        const targetTop = peek(towerId);
        const valid = targetTop === null || drag.size < targetTop;
        $('.tower[data-tower="' + towerId + '"]').addClass(valid ? 'drag-over' : 'drag-invalid');
      }
    }
  }

  // Shared cleanup for a drag that is ending, however it ends.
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

    if (!toTower || toTower === fromTower) {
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

  // Delegated so it keeps working after render() rebuilds the disk elements.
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
