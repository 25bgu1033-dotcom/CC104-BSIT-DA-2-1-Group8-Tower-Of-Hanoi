// Tower of Hanoi
// day 5 - drag and drop instead of click, click click was annoying

(function () {
  var DISK_PIXEL_HEIGHT = 26;
  var DISK_GAP = 4;
  var BASE_OFFSET = 4;

  // each pillar is a stack (array), last item = top disk
  var towers = {
    A: [3, 2, 1],
    B: [],
    C: []
  };

  var moveCount = 0;
  var gameWon = false;
  var drag = null; // info about the disk being dragged right now

  var $moveCount = $('#move-count');
  var $message = $('#message');
  var $winBanner = $('#win-banner');
  var $finalMoves = $('#final-moves');

  function peek(towerId) {
    var stack = towers[towerId];
    return stack.length ? stack[stack.length - 1] : null;
  }

  function render() {
    ['A', 'B', 'C'].forEach(function (id) {
      var $container = $('#disks-' + id);
      $container.empty();

      var stack = towers[id];
      stack.forEach(function (size, index) {
        var bottom = BASE_OFFSET + index * (DISK_PIXEL_HEIGHT + DISK_GAP);
        var $disk = $('<div>')
          .addClass('disk size-' + size)
          .css('bottom', bottom + 'px')
          .text(size);

        // only the top one can be grabbed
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

  function attemptMove(fromId, toId) {
    var movingDisk = peek(fromId);
    var targetTop = peek(toId);

    if (targetTop !== null && movingDisk > targetTop) {
      setMessage('A size ' + movingDisk + ' disk cannot rest on a smaller size ' + targetTop + ' disk.', 'error');
      return;
    }

    var disk = towers[fromId].pop();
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

  // ---- dragging (mouse only for now) ----

  function startDrag(e, towerId, diskEl) {
    e.preventDefault();

    var size = peek(towerId);

    // floating copy of the disk that follows the mouse
    var ghost = document.createElement('div');
    ghost.className = 'disk size-' + size;
    ghost.textContent = size;
    ghost.style.position = 'fixed';
    ghost.style.left = e.clientX + 'px';
    ghost.style.top = e.clientY + 'px';
    ghost.style.transform = 'translate(-50%, -50%)';
    ghost.style.zIndex = '999';
    ghost.style.pointerEvents = 'none'; // so elementFromPoint can see what's under it
    document.body.appendChild(ghost);

    drag = {
      fromTower: towerId,
      size: size,
      diskEl: diskEl,
      ghost: ghost,
      overTower: null
    };

    diskEl.style.visibility = 'hidden';
    setMessage('Holding disk ' + size + '. Drop it on a pillar.');

    $(document).on('mousemove', onDragMove);
    $(document).on('mouseup', onDragEnd);
  }

  function towerUnderPoint(x, y) {
    var el = document.elementFromPoint(x, y);
    var towerEl = el ? el.closest('.tower') : null;
    return towerEl ? towerEl.getAttribute('data-tower') : null;
  }

  function onDragMove(e) {
    if (!drag) return;

    drag.ghost.style.left = e.clientX + 'px';
    drag.ghost.style.top = e.clientY + 'px';

    var towerId = towerUnderPoint(e.clientX, e.clientY);

    if (towerId !== drag.overTower) {
      $('.tower').removeClass('drag-over');
      drag.overTower = towerId;
      if (towerId) {
        $('.tower[data-tower="' + towerId + '"]').addClass('drag-over');
      }
    }
  }

  function onDragEnd(e) {
    if (!drag) return;

    $(document).off('mousemove', onDragMove);
    $(document).off('mouseup', onDragEnd);

    $('.tower').removeClass('drag-over');
    drag.ghost.remove();
    drag.diskEl.style.visibility = '';

    var fromTower = drag.fromTower;
    var toTower = drag.overTower;
    drag = null;

    console.log('dropped', fromTower, '->', toTower);

    if (!toTower) {
      setMessage('Press and drag the top disk from a pillar to move it.');
      return;
    }

    attemptMove(fromTower, toTower);
  }

  $('.towers').on('mousedown', '.disk.is-top', function (e) {
    var towerId = $(this).parent().attr('id').replace('disks-', '');
    startDrag(e, towerId, this);
  });

  $('#reset-btn, #play-again-btn').on('click', resetGame);

  render();

  // TODO: doesn't work on my phone at all (touch)
  // TODO: disk jumps to the middle of the cursor when I grab it by the edge
  // TODO: dropping on the same pillar counts as a move?? check
  // TODO: can still drag after winning, I removed the check by accident
  // TODO: let go of the mouse outside the window -> ghost gets stuck
  // TODO: red highlight if the move isn't allowed
})();
