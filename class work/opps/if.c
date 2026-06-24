#include <stdio.h>
#include <conio.h>

int main() // Change return type to int
{
    int i, j;

    for (i = 1; i <= 10; i++)
    {
        for (j = 1; j <= 10; j++) // Corrected variable name i to j
        {
            printf("%d", j);
        }
        printf("\n"); // Removed extra argument j
    }
    getch();
    return 0; // Added return statement
}

