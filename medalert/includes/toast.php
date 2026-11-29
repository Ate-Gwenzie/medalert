<!-- Toast System -->
<?php if ($toast): ?>
  <div class="toast-container" id="toastContainer">
    <div class="toast toast-<?= h($toast['type']) ?>">
      <div><?= h($toast['msg']) ?></div>
      <button class="toast-close" onclick="this.closest('.toast').remove()">×</button>
    </div>
  </div>
  <script>
    setTimeout(() => {
      const tc = document.getElementById('toastContainer');
      if (tc) tc.style.transition = 'opacity 0.4s', tc.style.opacity = '0', setTimeout(() => tc.remove(), 400);
    }, 4500);
  </script>
<?php endif; ?>
