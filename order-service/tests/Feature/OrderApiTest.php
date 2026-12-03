<?php

namespace Tests\Feature;

use Tests\TestCase;

class OrderApiTest extends TestCase
{
    public function test_checkout_requires_user_id(): void
    {
        $response = $this->postJson('/orders', []);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['user_id']);
    }

    public function test_checkout_rejects_invalid_user_id(): void
    {
        $response = $this->postJson('/orders', [
            'user_id' => 'bukan-angka',
        ]);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['user_id']);
    }

    public function test_checkout_allows_browser_post_preflight(): void
    {
        $response = $this->call('OPTIONS', '/orders', [], [], [], [
            'HTTP_ORIGIN' => 'http://localhost:5173',
            'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
            'HTTP_ACCESS_CONTROL_REQUEST_HEADERS' => 'content-type',
        ]);

        $response->assertNoContent()
            ->assertHeader('Access-Control-Allow-Origin', '*')
            ->assertHeader('Access-Control-Allow-Methods');
    }
}
