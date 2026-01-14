<?php

if (!function_exists('chkAccess')) {
    function chkAccess($accessId)
    {
        $allowed = session('access_rights', []);
        return in_array((int)$accessId, array_map('intval', $allowed), true);
    }
}

