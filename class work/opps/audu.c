#include <stdio.h>
#include <conio.h>

void main ()
{
    int i,j;
    clrscr();
    for(i=2; i<=8; i++)
    {
        for(j=2; j<=8; j++) // Corrected variable name i to j
        {
            printf("%d", j);
        }
        printf("\n"); // Removed extra argument j
    }
    getch();
}
