<?php require_once __DIR__ . '/mobile_nav.php'; ?>

<footer class="foot">
  MedAlert Campus Emergency & Health Prototype · Design Reference: Figma Node 1:2 · Real emergency? Call 911 immediately.
</footer>

<?php require_once __DIR__ . '/modals.php'; ?>

<!-- Client JavaScript Logic -->
<script>
  window.medAlertRequests = <?= $jsonRequests ?: '[]' ?>;
  window.medAlertNotifications = <?= $jsonNotifications ?: '[]' ?>;
  window.medAlertEquipment = <?= $jsonEquipment ?: '[]' ?>;
  window.medAlertStaff = <?= $jsonStaff ?: '[]' ?>;
</script>
<script src="js/app.js"></script>

</body>
</html>
