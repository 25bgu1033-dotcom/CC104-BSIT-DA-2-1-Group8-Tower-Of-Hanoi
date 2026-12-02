// Tower of Hanoi
// day 4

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
  var selected = null;
  var gameWon = false;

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

      towers[id].forEach(function (size, index) {
        // each disk is positioned from the bottom now (needed for animating later)
        var bottom = BASE_OFFSET + index * (DISK_PIXEL_HEIGHT + DISK_GAP);
        $('<div>')
          .addClass('disk size-' + size)
          .css('bottom', bottom + 'px')
          .text(size)
          .appendTo($container);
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

    if (movingDisk === null) {
      setMessage('Pillar ' + fromId + ' is empty.', 'error');
      return;
    }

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
    selected = null;
    $('.tower').removeClass('selected');
    $winBanner.prop('hidden', true);
    setMessage('Click a pillar to pick up its top disk, then click where it should go.');
    render();
  }

  $('.tower').on('click', function () {
    if (gameWon) return;

    var id = $(this).attr('data-tower');

    if (selected === null) {
      if (peek(id) === null) {
        setMessage('Pillar ' + id + ' is empty.', 'error');
        return;
      }
      selected = id;
      $(this).addClass('selected');
      setMessage('Picked up disk ' + peek(id) + '. Now click a pillar to drop it.');
    } else {
      if (selected !== id) {
        attemptMove(selected, id);
      }
      $('.tower').removeClass('selected');
      selected = null;
    }
  });

  $('#reset-btn, #play-again-btn').on('click', resetGame);

  render();

  // TODO: message text changing length makes the whole layout jump
  // TODO: clicking twice is annoying, try drag and drop instead
  // TODO: intro screen with our names
})();
