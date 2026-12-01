// Tower of Hanoi
// day 3 - fixed the rules, added win + reset

// each tower is an array used like a stack. last item = top disk
// 3 = biggest disk, 1 = smallest
var towers = {
  A: [3, 2, 1],
  B: [],
  C: []
};

var moveCount = 0;
var selected = null; // which tower is picked up right now

// look at the top disk without removing it
function peek(id) {
  var stack = towers[id];
  if (stack.length === 0) {
    return null;
  }
  return stack[stack.length - 1];
}

function render() {
  ['A', 'B', 'C'].forEach(function (id) {
    $('#disks-' + id).empty();
    for (var i = 0; i < towers[id].length; i++) {
      var size = towers[id][i];
      $('#disks-' + id).append('<div class="disk size-' + size + '">' + size + '</div>');
    }
  });
  $('#move-count').text(moveCount);
}

function setMessage(text, isError) {
  $('#message').text(text);
  if (isError) {
    $('#message').addClass('error');
  } else {
    $('#message').removeClass('error');
  }
}

function tryMove(from, to) {
  if (from === to) {
    return; // clicked the same tower twice, ignore
  }

  var moving = peek(from);
  var target = peek(to);

  if (moving === null) {
    setMessage('That tower is empty!', true);
    return;
  }

  // BIG disk can't go on a SMALL disk (had this backwards before...)
  if (target !== null && moving > target) {
    setMessage('A size ' + moving + ' disk cannot go on a size ' + target + ' disk.', true);
    return;
  }

  towers[to].push(towers[from].pop());
  moveCount++; // only count real moves now
  setMessage('Moved disk ' + moving + ' from ' + from + ' to ' + to);
  render();

  if (towers.C.length === 3) {
    alert('You win! Moves: ' + moveCount);
  }
}

$('.tower').click(function () {
  var id = $(this).attr('data-tower');

  if (selected === null) {
    selected = id;
    $(this).addClass('selected');
  } else {
    tryMove(selected, id);
    $('.tower').removeClass('selected');
    selected = null;
  }
});

function resetGame() {
  towers = { A: [3, 2, 1], B: [], C: [] };
  moveCount = 0;
  render();
}

$('#reset-btn').click(resetGame);

render();

// TODO: alert is ugly, make a proper win message
// TODO: after winning you can keep moving disks, should lock it
// TODO: reset doesnt clear the message or the selected tower
// TODO: make it look like an actual game
