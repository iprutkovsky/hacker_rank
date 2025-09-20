function getSessionCount(timeout, userIds, timestamps) {
  // Write your code here
  let i = 0;
  let j = 0;
  let sessionCount = 0;

  function timeStampsResolver(timestamps, i, j, timeout) {
    let left = i;
    let right = j;

    while (++left < right) {
      timestamps[left] - timestamps[left - 1] > timeout && sessionCount++;
    }
    sessionCount++;
    return;
  }

  while (userIds[i] == userIds[j]) {
    j++;
    if (userIds[i] != userIds[j]) {
      timeStampsResolver(timestamps, i, j, timeout);
      i = j;
      if (j == userIds.length) {
        break;
      }
    }
  }
  return sessionCount;
}

// console.log(getSessionCount(10, ['u1', 'u1', 'u1', 'u2', 'u2', 'u2', 'u2'], [1, 5, 17, 3, 10, 20, 35])); // 4
// console.log(getSessionCount(10, ['u1', 'u2', 'u2', 'u2', 'u2', 'u3', 'u3'], [1, 3, 5, 10, 20, 22, 35])); // 4
// console.log(getSessionCount(10, ['u1', 'u1', 'u1', 'u2', 'u3', 'u3', 'u3'], [1, 5, 17, 3, 10, 20, 35])); // 5
// console.log(getSessionCount(10, ['u1', 'u1', 'u1', 'u2', 'u2', 'u2', 'u3'], [1, 5, 17, 3, 10, 20, 35])); // 4